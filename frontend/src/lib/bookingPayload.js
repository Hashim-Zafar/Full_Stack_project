import { dateKeyAndMinuteToIso } from "@/helpers/datetime";
import { getCartTotals } from "@/helpers/cart";

/** Turn the cart into the body POST /bookings expects. Returns null if something is missing. */
export function buildBookingPayload({ services, selectedProfessionalId, selectedDateKey, selectedTime, customerNote }) {
  const { totalPrice, totalMinutes } = getCartTotals(services);
  const isComplete = services.length > 0 && selectedProfessionalId && selectedDateKey && selectedTime !== null;

  if (!isComplete) return null;

  return {
    professionalId: selectedProfessionalId,
    startAt: dateKeyAndMinuteToIso(selectedDateKey, selectedTime),
    services: services.map((service) => service.id),
    totalTime: totalMinutes,
    totalPrice,
    notes: customerNote.trim(),
  };
}
