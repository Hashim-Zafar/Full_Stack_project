"use client";

import { usePathname } from "next/navigation";
import { BOOKING_STEPS } from "@/config/booking";

const normalize = (path) => (path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path);

/** The current booking step, its index, and the previous / next steps. */
export function useBookingStep() {
  const pathname = normalize(usePathname() ?? "/");
  const index = BOOKING_STEPS.findIndex((step) => step.href === pathname);

  return {
    pathname,
    index,
    step: BOOKING_STEPS[index] ?? null,
    previous: index > 0 ? BOOKING_STEPS[index - 1] : null,
    next: index >= 0 ? (BOOKING_STEPS[index + 1] ?? null) : null,
  };
}
