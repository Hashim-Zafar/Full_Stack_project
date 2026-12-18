import { DateTime } from 'luxon';
import type { MinuteInterval } from '../../interfaces/minute-interval.interface';

/** A shop-local calendar day, e.g. "2026-12-04". */
export type DateKey = string;

export interface DayRange {
  start: Date;
  end: Date;
}

/** Parse a "YYYY-MM-DD" key as midnight in the given zone. Returns null if invalid. */
export function parseDateKey(dateKey: DateKey, timeZone: string): DateTime | null {
  const day = DateTime.fromISO(dateKey, { zone: timeZone }).startOf('day');
  return day.isValid ? day : null;
}

/** UTC instants for the start and end of a shop-local day. */
export function dayRangeUtc(day: DateTime): DayRange {
  return {
    start: day.toUTC().toJSDate(),
    end: day.plus({ days: 1 }).toUTC().toJSDate(),
  };
}

/** 0 = Monday … 6 = Sunday (Luxon uses 1 = Monday … 7 = Sunday). */
export function dayOfWeekIndex(day: DateTime): number {
  return day.weekday - 1;
}

/** Today's date key in the shop's timezone. */
export function todayDateKey(timeZone: string): DateKey {
  return DateTime.now().setZone(timeZone).toFormat('yyyy-LL-dd');
}

/** Minutes since local midnight right now, in the shop's timezone. */
export function nowMinuteOfDay(timeZone: string): number {
  const now = DateTime.now().setZone(timeZone);
  return now.hour * 60 + now.minute;
}

/** Shop-local minutes from midnight for a UTC instant, measured from `day`. */
export function minutesFromDayStart(instant: Date, day: DateTime): number {
  return DateTime.fromJSDate(instant).diff(day, 'minutes').minutes;
}

/**
 * Convert a UTC range (booking / time off) into a minute interval on `day`,
 * clipped to that day. Returns null if it does not touch the day.
 */
export function utcRangeToDayInterval(start: Date, end: Date, day: DateTime): MinuteInterval | null {
  const startMin = Math.max(0, Math.floor(minutesFromDayStart(start, day)));
  const endMin = Math.min(24 * 60, Math.ceil(minutesFromDayStart(end, day)));
  return endMin > startMin ? [startMin, endMin] : null;
}

/** Exact minutes from local midnight, or null if the instant is not a whole minute on `day`. */
export function instantToMinuteOfDay(instant: Date, day: DateTime): number | null {
  const minutes = minutesFromDayStart(instant, day);
  if (!Number.isInteger(minutes) || minutes < 0 || minutes >= 24 * 60) return null;
  return minutes;
}

/** The shop-local day an instant falls on. */
export function shopDayOf(instant: Date, timeZone: string): DateTime {
  return DateTime.fromJSDate(instant, { zone: timeZone }).startOf('day');
}
