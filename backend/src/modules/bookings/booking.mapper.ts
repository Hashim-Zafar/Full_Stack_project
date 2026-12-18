import type { Booking } from '../../database/schema';

/** What the API returns for a booking (no internal user id). */
export interface BookingResponse {
  id: string;
  professionalId: string;
  services: string[];
  totalTime: number;
  totalPrice: number;
  notes: string;
  startAt: string;
  endAt: string;
  customerName: string;
  customerEmail: string;
  createdAt: string;
}

export function toBookingResponse(booking: Booking): BookingResponse {
  return {
    id: booking.id,
    professionalId: booking.professionalId,
    services: booking.services,
    totalTime: booking.totalTime,
    totalPrice: booking.totalPrice,
    notes: booking.notes,
    startAt: booking.startAt.toISOString(),
    endAt: booking.endAt.toISOString(),
    customerName: booking.customerName,
    customerEmail: booking.customerEmail,
    createdAt: booking.createdAt.toISOString(),
  };
}
