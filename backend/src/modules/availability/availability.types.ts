import type { MinuteInterval } from '../../common/interfaces/minute-interval.interface';

export interface AvailabilityWindow {
  key: 'morning' | 'noon' | 'evening';
  title: string;
  /** Free ranges inside the window, in minutes from midnight. */
  intervals: MinuteInterval[];
  /** Bookable start times, "HH:mm". */
  slots: string[];
}

export interface DayAvailability {
  date: string;
  professionalId: string;
  windows: AvailabilityWindow[];
}

/** For each professional: the windows and every bookable start minute. */
export interface ProfessionalAvailability {
  professionalId: string;
  windows: { key: AvailabilityWindow['key']; title: string; intervals: MinuteInterval[]; starts: number[] }[];
  allStarts: Set<number>;
}
