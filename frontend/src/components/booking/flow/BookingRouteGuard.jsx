"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { isStepReachable } from "@/helpers/bookingSteps";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartStore } from "@/store/cart.store";

/** Sends the customer back to the Services step if they open a later step too early. */
export default function BookingRouteGuard() {
  const router = useRouter();
  const { index } = useBookingStep();
  const servicesCount = useCartStore((state) => state.services.length);
  const selectedProfessionalId = useCartStore((state) => state.selectedProfessionalId);

  useEffect(() => {
    if (index > 0 && !isStepReachable(index, { servicesCount, selectedProfessionalId })) {
      router.replace(ROUTES.bookings);
    }
  }, [index, servicesCount, selectedProfessionalId, router]);

  return null;
}
