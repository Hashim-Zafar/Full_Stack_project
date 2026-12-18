"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartStore } from "@/store/cart.store";
import ActionHeader from "./ActionHeader";
import CancelBookingModal from "./CancelBookingModal";

/** Page title for the current step, with Back and Cancel. */
export default function BookingFlowHeader() {
  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);
  const { step, previous } = useBookingStep();
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  const closeCancel = useCallback(() => setIsCancelOpen(false), []);

  const goBack = () => router.push(previous?.href ?? ROUTES.home);

  const cancelBooking = () => {
    setIsCancelOpen(false);
    clearCart();
    router.push(ROUTES.home);
  };

  return (
    <>
      <ActionHeader title={step?.title ?? "Booking"} onBack={goBack} onClose={() => setIsCancelOpen(true)} />
      <CancelBookingModal open={isCancelOpen} onKeepBooking={closeCancel} onCancelBooking={cancelBooking} />
    </>
  );
}
