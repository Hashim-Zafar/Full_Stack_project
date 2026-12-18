import { Inject, Injectable } from '@nestjs/common';
import { and, eq, gt, inArray, lt } from 'drizzle-orm';
import type { DayRange } from '../../common/utils/time/datetime.util';
import { DRIZZLE } from '../../database/database.constants';
import type { Database } from '../../database/database.types';
import { bookings, timeOff, workingHours } from '../../database/schema';

export interface WorkingShift {
  professionalId: string;
  startMin: number;
  endMin: number;
}

export interface BusyPeriod {
  professionalId: string;
  startAt: Date;
  endAt: Date;
}

/**
 * Read-only queries about who works when and who is already busy.
 * Used by availability (to show slots) and by bookings (to validate a request).
 */
@Injectable()
export class ScheduleRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /** Shifts on a weekday; pass professionalIds to narrow it down, or omit for everyone. */
  async findShifts(dayOfWeek: number, professionalIds?: string[]): Promise<WorkingShift[]> {
    const filters = [eq(workingHours.dayOfWeek, dayOfWeek)];
    if (professionalIds) filters.push(inArray(workingHours.professionalId, professionalIds));

    return this.db
      .select({
        professionalId: workingHours.professionalId,
        startMin: workingHours.startMin,
        endMin: workingHours.endMin,
      })
      .from(workingHours)
      .where(and(...filters));
  }

  /** Existing bookings and time off that overlap the given range. */
  async findBusyPeriods(range: DayRange, professionalIds: string[]): Promise<BusyPeriod[]> {
    if (professionalIds.length === 0) return [];

    const [bookedPeriods, offPeriods] = await Promise.all([
      this.db
        .select({ professionalId: bookings.professionalId, startAt: bookings.startAt, endAt: bookings.endAt })
        .from(bookings)
        .where(
          and(
            inArray(bookings.professionalId, professionalIds),
            lt(bookings.startAt, range.end),
            gt(bookings.endAt, range.start),
          ),
        ),
      this.db
        .select({ professionalId: timeOff.professionalId, startAt: timeOff.startAt, endAt: timeOff.endAt })
        .from(timeOff)
        .where(
          and(
            inArray(timeOff.professionalId, professionalIds),
            lt(timeOff.startAt, range.end),
            gt(timeOff.endAt, range.start),
          ),
        ),
    ]);

    return [...bookedPeriods, ...offPeriods];
  }
}
