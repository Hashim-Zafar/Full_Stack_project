import { refreshSession } from "@/lib/supabase/proxy";

/** Next.js proxy (formerly "middleware"): keeps the sign-in session fresh. */
export function proxy(request) {
  return refreshSession(request);
}

export const config = {
  // Only pages that need the session: the booking flow, sign-in and the confirmation page.
  matcher: ["/bookings/:path*", "/auth/:path*", "/booking-confirmed/:path*"],
};
