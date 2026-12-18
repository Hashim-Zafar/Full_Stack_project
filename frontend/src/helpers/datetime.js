import { DateTime } from "luxon";
import { SHOP } from "@/config/shop";

/**
 * Dates in the booking flow are "date keys" ("YYYY-MM-DD") in the shop's
 * timezone, so a customer abroad still books Islamabad time.
 */
const ZONE = SHOP.timeZone;
const DATE_KEY_FORMAT = "yyyy-LL-dd";

/** Today's date key in the shop timezone. */
export function todayDateKey() {
  return DateTime.now().setZone(ZONE).toFormat(DATE_KEY_FORMAT);
}

/** A calendar Date picked in the UI → date key. */
export function toDateKey(date) {
  return DateTime.fromObject(
    { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() },
    { zone: ZONE },
  ).toFormat(DATE_KEY_FORMAT);
}

/** Date key → plain local Date at midnight (for calendar widgets). */
export function dateKeyToLocalDate(dateKey) {
  const { year, month, day } = DateTime.fromISO(dateKey);
  return new Date(year, month - 1, day);
}

/** Date key + minutes from midnight (shop time) → ISO string in UTC for the API. */
export function dateKeyAndMinuteToIso(dateKey, minute) {
  return DateTime.fromISO(dateKey, { zone: ZONE }).startOf("day").plus({ minutes: minute }).toUTC().toISO();
}

/** "2026-12-07" → "Monday, 7 December 2026" */
export function formatDateKey(dateKey) {
  return DateTime.fromISO(dateKey, { zone: ZONE }).toFormat("cccc, d LLLL yyyy");
}

/** ISO instant → shop-local date and time labels. */
export function formatInstant(iso) {
  const local = DateTime.fromISO(iso).setZone(ZONE);
  return { date: local.toFormat("cccc, d LLLL yyyy"), time: local.toFormat("h:mm a") };
}

export function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Consecutive days starting at `start` (inclusive), `count + 1` items. */
export function buildDayRange(start, count) {
  return Array.from({ length: count + 1 }, (_, index) => addDays(start, index));
}
