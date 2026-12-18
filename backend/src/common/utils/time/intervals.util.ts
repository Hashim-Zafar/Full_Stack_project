import type { MinuteInterval } from '../../interfaces/minute-interval.interface';

/** Overlap of two intervals, or null when they do not overlap. */
export function intersect(a: MinuteInterval, b: MinuteInterval): MinuteInterval | null {
  const start = Math.max(a[0], b[0]);
  const end = Math.min(a[1], b[1]);
  return start < end ? [start, end] : null;
}

/** Sort and join intervals that overlap or touch. */
export function mergeIntervals(intervals: MinuteInterval[]): MinuteInterval[] {
  if (intervals.length === 0) return [];

  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged: MinuteInterval[] = [[...sorted[0]] as MinuteInterval];

  for (const [start, end] of sorted.slice(1)) {
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged;
}

/** Remove every busy interval from the free ones. */
export function subtractIntervals(free: MinuteInterval[], busy: MinuteInterval[]): MinuteInterval[] {
  let remaining = [...free];

  for (const [busyStart, busyEnd] of busy) {
    remaining = remaining.flatMap(([start, end]): MinuteInterval[] => {
      if (busyEnd <= start || busyStart >= end) return [[start, end]];

      const pieces: MinuteInterval[] = [];
      if (busyStart > start) pieces.push([start, busyStart]);
      if (busyEnd < end) pieces.push([busyEnd, end]);
      return pieces;
    });

    if (remaining.length === 0) break;
  }

  return remaining;
}
