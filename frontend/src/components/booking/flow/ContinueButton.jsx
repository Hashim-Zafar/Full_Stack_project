"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import { isStepComplete } from "@/helpers/bookingSteps";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartStore } from "@/store/cart.store";

/** Goes to the next booking step once the current one is complete. */
export default function ContinueButton() {
  const router = useRouter();
  const { index, next } = useBookingStep();

  const canContinue = useCartStore((state) =>
    isStepComplete(index, {
      servicesCount: state.services.length,
      selectedProfessionalId: state.selectedProfessionalId,
      selectedDateKey: state.selectedDateKey,
      selectedTime: state.selectedTime,
    }),
  );

  return (
    <Button onClick={() => next && router.push(next.href)} disabled={!canContinue || !next}>
      Continue
    </Button>
  );
}
