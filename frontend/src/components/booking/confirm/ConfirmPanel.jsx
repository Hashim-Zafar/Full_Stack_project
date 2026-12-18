"use client";

import { useState } from "react";
import Link from "next/link";
import { BOOKING_STEPS } from "@/config/booking";
import { formatDuration, formatPrice } from "@/helpers/format";
import { useBookingSubmission } from "@/hooks/useBookingSubmission";
import { useCartTotals } from "@/hooks/useCartTotals";
import { buildBookingPayload } from "@/lib/bookingPayload";
import { pendingBookingStorage } from "@/lib/pendingBooking";
import { useCartStore } from "@/store/cart.store";
import SignInModal from "@/components/auth/SignInModal";
import Button from "@/components/ui/Button/Button";
import SuccessOverlay from "../feedback/SuccessOverlay";
import SummaryCard from "../summary/SummaryCard";
import styles from "../summary/Summary.module.css";

const TIME_STEP = BOOKING_STEPS.find((step) => step.key === "time");

/**
 * Totals + "Confirm booking".
 * Signed in → books straight away. Signed out → saves the booking and asks for Google sign-in;
 * it is completed on /auth/complete after the redirect.
 */
export default function ConfirmPanel() {
  const { totalPrice, totalMinutes } = useCartTotals();
  const isComplete = useCartStore((state) => buildBookingPayload(state) !== null);
  const { submit, status, errorMessage } = useBookingSubmission();
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const canConfirm = isComplete && status !== "submitting" && status !== "success";

  const handleConfirm = async () => {
    const current = buildBookingPayload(useCartStore.getState());
    if (!current) return;

    const result = await submit(current);
    if (result === "unauthenticated") {
      pendingBookingStorage.save(current);
      setIsSignInOpen(true);
    }
    if (result === "success") pendingBookingStorage.clear();
  };

  return (
    <>
      <SignInModal open={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
      <SuccessOverlay show={status === "success"} />

      <SummaryCard>
        <div className={styles.totalRow}>
          <span>Total time</span>
          <strong>{formatDuration(totalMinutes)}</strong>
        </div>
        <div className={styles.totalRow}>
          <span>Total price</span>
          <strong>{formatPrice(totalPrice)}</strong>
        </div>

        {status === "error" && (
          <p role="alert" className={styles.error}>
            {errorMessage} <Link href={TIME_STEP.href}>Choose another time</Link>
          </p>
        )}

        <Button onClick={handleConfirm} disabled={!canConfirm} isLoading={status === "submitting"}>
          Confirm booking
        </Button>
      </SummaryCard>
    </>
  );
}
