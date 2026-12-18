"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { useBookingSubmission } from "@/hooks/useBookingSubmission";
import { pendingBookingStorage } from "@/lib/pendingBooking";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import LoadingDots from "@/components/ui/LoadingDots/LoadingDots";
import SuccessOverlay from "@/components/booking/feedback/SuccessOverlay";
import styles from "./CompletePendingBooking.module.css";

/** Reads the booking saved before sign-in and submits it once. */
export default function CompletePendingBooking() {
  const router = useRouter();
  const { submit, status, errorMessage } = useBookingSubmission();
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const pending = pendingBookingStorage.load();
    if (!pending) {
      router.replace(`${ROUTES.bookings}?error=missing_booking`);
      return;
    }

    submit(pending).then((result) => {
      if (result === "success" || result === "error") pendingBookingStorage.clear();
      if (result === "unauthenticated") router.replace(`${ROUTES.bookings}?error=signin_failed`);
    });
  }, [router, submit]);

  return (
    <div className={styles.wrapper}>
      <SuccessOverlay show={status === "success"} />

      {status === "error" ? (
        <div role="alert" className={styles.card}>
          <h1 className={styles.title}>We couldn’t complete your booking</h1>
          <p className={styles.text}>{errorMessage}</p>
          <ArrowLink href={ROUTES.bookings} variant="solid">
            Start a new booking
          </ArrowLink>
          <Link href={ROUTES.home} className={styles.homeLink}>
            Back to home
          </Link>
        </div>
      ) : (
        <p className={styles.status}>
          Confirming your booking <LoadingDots label="Confirming your booking" />
        </p>
      )}
    </div>
  );
}
