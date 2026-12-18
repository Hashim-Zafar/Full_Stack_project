import type { MinuteInterval } from '../common/interfaces/minute-interval.interface';

/**
 * Business rules for the salon. Change values here, not inside services.
 * Minutes are counted from local midnight in SHOP_TIMEZONE.
 */
export const SHOP_TIMEZONE = 'Asia/Karachi';

/** Slot grid the customer picks from (every 10 minutes). */
export const SLOT_STEP_MINUTES = 10;

/** The longest booking the API accepts (sum of all services in the cart). */
export const MAX_BOOKING_MINUTES = 8 * 60;

/** How far ahead customers can book. Matches the 40-day strip in the UI. */
export const MAX_DAYS_AHEAD = 40;

/** Display windows the time picker groups slots into. */
export const DAY_WINDOWS: ReadonlyArray<{ key: 'morning' | 'noon' | 'evening'; title: string; range: MinuteInterval }> =
  [
    { key: 'morning', title: 'Morning', range: [9 * 60, 12 * 60] },
    { key: 'noon', title: 'Noon', range: [12 * 60, 17 * 60] },
    { key: 'evening', title: 'Evening', range: [17 * 60, 21 * 60] },
  ];

/** Professional id the frontend sends when the customer picks "Any professional". */
export const ANY_PROFESSIONAL_ID = 'any';
