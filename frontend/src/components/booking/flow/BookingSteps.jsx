"use client";

import Link from "next/link";
import { BOOKING_STEPS } from "@/config/booking";
import { cx } from "@/helpers/dom";
import { isStepReachable } from "@/helpers/bookingSteps";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartStore } from "@/store/cart.store";
import styles from "./BookingSteps.module.css";

/** Breadcrumb of the four steps (desktop only). Later steps unlock as choices are made. */
export default function BookingSteps() {
  const { index: currentIndex } = useBookingStep();
  const servicesCount = useCartStore((state) => state.services.length);
  const selectedProfessionalId = useCartStore((state) => state.selectedProfessionalId);

  return (
    <nav aria-label="Booking steps" className={styles.nav}>
      <ol className={styles.list}>
        {BOOKING_STEPS.map((step, index) => {
          const isReachable = isStepReachable(index, { servicesCount, selectedProfessionalId });
          const isCurrent = index === currentIndex;

          return (
            <li key={step.key} className={styles.item}>
              {isReachable ? (
                <Link
                  href={step.href}
                  aria-current={isCurrent ? "step" : undefined}
                  className={cx(styles.step, isCurrent ? styles.current : styles.available)}
                >
                  {step.label}
                </Link>
              ) : (
                <span aria-disabled="true" className={cx(styles.step, styles.locked)}>
                  {step.label}
                </span>
              )}

              {index < BOOKING_STEPS.length - 1 && (
                <span className={styles.separator} aria-hidden="true">
                  {">"}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
