import { apiRequest } from "./client";

/** Create a booking for the signed-in customer. Throws ApiError 409 if the slot was taken. */
export function createBooking(payload, accessToken) {
  return apiRequest("/bookings", { method: "POST", body: payload, accessToken });
}

/** One of the signed-in customer's bookings. */
export function fetchBooking(id, accessToken) {
  return apiRequest(`/bookings/${encodeURIComponent(id)}`, { accessToken });
}
