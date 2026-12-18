import { BadRequestException, Injectable } from '@nestjs/common';
import type { DateTime } from 'luxon';
import type { MinuteInterval } from '../../common/interfaces/minute-interval.interface';
import {
  dayOfWeekIndex,
  dayRangeUtc,
  nowMinuteOfDay,
  parseDateKey,
  todayDateKey,
  utcRangeToDayInterval,
} from '../../common/utils/time/datetime.util';
import { mergeIntervals, subtractIntervals } from '../../common/utils/time/intervals.util';
import { clipToWindow, intervalsToSlotStarts, minuteToHHMM } from '../../common/utils/time/slots.util';
import {
  ANY_PROFESSIONAL_ID,
  DAY_WINDOWS,
  MAX_DAYS_AHEAD,
  SHOP_TIMEZONE,
  SLOT_STEP_MINUTES,
} from '../../config/shop.config';
import { BusyPeriod, ScheduleRepository, WorkingShift } from '../schedule/schedule.repository';
import type { AvailabilityWindow, DayAvailability, ProfessionalAvailability } from './availability.types';

/**
 * Works out free time slots. This is the single source of truth:
 * the time picker shows these slots, and a booking is accepted only if its
 * start time is one of them.
 */
@Injectable()
export class AvailabilityService {
  constructor(private readonly schedule: ScheduleRepository) {}

  /** Slots shown in the time picker for one professional, or merged across everyone for "any". */
  async getDayAvailability(professionalId: string, dateKey: string, duration: number): Promise<DayAvailability> {
    const day = this.parseDay(dateKey);
    const perProfessional = await this.getAvailabilityByProfessional(day, professionalId, duration);

    return {
      date: dateKey,
      professionalId,
      windows: this.combineWindows(perProfessional),
    };
  }

  /**
   * Availability per professional for a day. With "any", covers every professional
   * who has working hours that weekday.
   */
  async getAvailabilityByProfessional(
    day: DateTime,
    professionalId: string,
    duration: number,
  ): Promise<ProfessionalAvailability[]> {
    if (!this.isWithinBookingHorizon(day)) return [];

    const isAny = professionalId === ANY_PROFESSIONAL_ID;
    const shifts = await this.schedule.findShifts(dayOfWeekIndex(day), isAny ? undefined : [professionalId]);
    const professionalIds = [...new Set(shifts.map((shift) => shift.professionalId))];
    const busyPeriods = await this.schedule.findBusyPeriods(dayRangeUtc(day), professionalIds);
    const pastCutoff = this.pastCutoffFor(day);

    return professionalIds.map((id) =>
      this.buildProfessionalAvailability(
        id,
        shifts.filter((shift) => shift.professionalId === id),
        busyPeriods.filter((period) => period.professionalId === id),
        day,
        duration,
        pastCutoff,
      ),
    );
  }

  /** Parse "YYYY-MM-DD" in the shop timezone, rejecting nonsense dates. */
  parseDay(dateKey: string): DateTime {
    const day = parseDateKey(dateKey, SHOP_TIMEZONE);
    if (!day) throw new BadRequestException('date is not a valid calendar date');
    return day;
  }

  isWithinBookingHorizon(day: DateTime): boolean {
    const today = parseDateKey(todayDateKey(SHOP_TIMEZONE), SHOP_TIMEZONE)!;
    return day >= today && day <= today.plus({ days: MAX_DAYS_AHEAD });
  }

  private buildProfessionalAvailability(
    professionalId: string,
    shifts: WorkingShift[],
    busyPeriods: BusyPeriod[],
    day: DateTime,
    duration: number,
    pastCutoff: MinuteInterval | null,
  ): ProfessionalAvailability {
    const working = mergeIntervals(
      shifts
        .filter((shift) => shift.endMin > shift.startMin)
        .map((shift): MinuteInterval => [shift.startMin, shift.endMin]),
    );

    const busy = busyPeriods
      .map((period) => utcRangeToDayInterval(period.startAt, period.endAt, day))
      .filter((interval): interval is MinuteInterval => interval !== null);
    if (pastCutoff) busy.push(pastCutoff);

    const free = subtractIntervals(working, mergeIntervals(busy));

    const windows = DAY_WINDOWS.map(({ key, title, range }) => {
      const intervals = clipToWindow(free, range);
      return { key, title, intervals, starts: intervalsToSlotStarts(intervals, SLOT_STEP_MINUTES, duration) };
    });

    return {
      professionalId,
      windows,
      allStarts: new Set(windows.flatMap((window) => window.starts)),
    };
  }

  /** Merge each window across professionals into what the customer sees. */
  private combineWindows(perProfessional: ProfessionalAvailability[]): AvailabilityWindow[] {
    return DAY_WINDOWS.map(({ key, title }, index) => {
      const windows = perProfessional.map((availability) => availability.windows[index]);
      const starts = [...new Set(windows.flatMap((window) => window.starts))].sort((a, b) => a - b);

      return {
        key,
        title,
        intervals: mergeIntervals(windows.flatMap((window) => window.intervals)),
        slots: starts.map(minuteToHHMM),
      };
    });
  }

  /** On today's date, everything up to the current minute is in the past. */
  private pastCutoffFor(day: DateTime): MinuteInterval | null {
    if (day.toFormat('yyyy-LL-dd') !== todayDateKey(SHOP_TIMEZONE)) return null;
    return [0, nowMinuteOfDay(SHOP_TIMEZONE) + 1];
  }
}
