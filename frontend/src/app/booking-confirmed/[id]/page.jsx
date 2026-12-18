import { notFound, redirect } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { ApiError } from "@/lib/api/client";
import { fetchBooking } from "@/lib/api/bookings";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import BookingConfirmation from "@/components/booking/confirmed/BookingConfirmation";
import ClearCartOnMount from "@/components/booking/confirmed/ClearCartOnMount";

export const metadata = {
  title: "Booking confirmed",
};

/** Server Component: loads the customer's booking with their session and shows the details. */
export default async function BookingConfirmedPage({ params }) {
  const { id } = await params;

  const supabase = await getSupabaseServerClient();
  const { data } = await supabase.auth.getSession();
  const accessToken = data.session?.access_token;
  if (!accessToken) redirect(ROUTES.home);

  let booking;
  try {
    booking = await fetchBooking(id, accessToken);
  } catch (error) {
    if (error instanceof ApiError && [400, 401, 404].includes(error.status)) notFound();
    throw error;
  }

  return (
    <main className="container">
      <ClearCartOnMount />
      <BookingConfirmation booking={booking} />
    </main>
  );
}
