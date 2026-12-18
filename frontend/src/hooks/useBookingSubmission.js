"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { SUCCESS_OVERLAY_MS } from "@/config/booking";
import { ROUTES } from "@/config/routes";
import { ApiError } from "@/lib/api/client";
import { createBooking } from "@/lib/api/bookings";
import { getAccessToken } from "@/lib/auth";

/**
 * Sends a booking to the API for the signed-in customer, plays the success
 * animation, then opens the confirmation page.
 *
 * status: "idle" | "submitting" | "success" | "unauthenticated" | "error"
 */
export function useBookingSubmission() {
  const router = useRouter();
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState(null);

  const submit = useCallback(
    async (payload) => {
      setStatus("submitting");
      setErrorMessage(null);

      try {
        const accessToken = await getAccessToken();
        if (!accessToken) throw new ApiError(401, "Please sign in to continue.");

        const booking = await createBooking(payload, accessToken);
        setStatus("success");
        window.setTimeout(() => router.replace(ROUTES.bookingConfirmed(booking.id)), SUCCESS_OVERLAY_MS);
        return "success";
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          setStatus("unauthenticated");
          return "unauthenticated";
        }
        setStatus("error");
        setErrorMessage(error.message);
        return "error";
      }
    },
    [router],
  );

  return { submit, status, errorMessage };
}
