/** Every internal URL in one place. */
export const ROUTES = {
  home: "/",
  bookings: "/bookings",
  authCallback: "/auth/callback",
  authComplete: "/auth/complete",
  bookingConfirmed: (id) => `/booking-confirmed/${id}`,
};
