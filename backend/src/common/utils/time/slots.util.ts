import type { MinuteInterval } from '../../interfaces/minute-interval.interface';
import { intersect } from './intervals.util';

/**
 * Every start time (on a `step`-minute grid) where a service of `duration`
 * minutes fits completely inside one of the intervals.
 */
export function intervalsToSlotStarts(intervals: MinuteInterval[], step: number, duration: number): number[] {
  const starts: number[] = [];

  for (const [start, end] of intervals) {
    for (let t = Math.ceil(start / step) * step; t + duration <= end; t += step) {
      starts.push(t);
    }
  }

  return starts;
}

/** Cut free intervals into a display window (e.g. Morning 09:00–12:00). */
export function clipToWindow(intervals: MinuteInterval[], window: MinuteInterval): MinuteInterval[] {
  return intervals.map((interval) => intersect(interval, window)).filter((i): i is MinuteInterval => i !== null);
}

/** 570 -> "09:30" */
export function minuteToHHMM(minute: number): string {
  const hh = String(Math.floor(minute / 60)).padStart(2, '0');
  const mm = String(minute % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}
