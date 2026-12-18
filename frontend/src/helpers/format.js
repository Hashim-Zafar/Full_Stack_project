import { SHOP } from "@/config/shop";

const priceFormatter = new Intl.NumberFormat(SHOP.locale, { maximumFractionDigits: 0 });

/** 1800 → "Rs 1,800" */
export function formatPrice(amount) {
  return `Rs ${priceFormatter.format(amount)}`;
}

/** 75 → "1 hr 15 min" */
export function formatDuration(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours <= 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} hr`;
  return `${hours} hr ${minutes} min`;
}

export function pad2(value) {
  return String(value).padStart(2, "0");
}

/** 570 → "09:30" */
export function minuteToHHMM(minute) {
  return `${pad2(Math.floor(minute / 60))}:${pad2(minute % 60)}`;
}

/** "09:30" → 570 */
export function hhmmToMinute(hhmm) {
  const [hours, minutes] = hhmm.split(":").map(Number);
  return hours * 60 + minutes;
}

/** 570 → "9:30 AM" */
export function minuteToTimeLabel(minute) {
  const hours = Math.floor(minute / 60);
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${pad2(minute % 60)} ${period}`;
}

/** [540, 720] → "09:00–12:00" */
export function intervalLabel([start, end]) {
  return `${minuteToHHMM(start)}–${minuteToHHMM(end)}`;
}

/** (1, "item") → "1 item", (3, "item") → "3 items" */
export function pluralize(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}
