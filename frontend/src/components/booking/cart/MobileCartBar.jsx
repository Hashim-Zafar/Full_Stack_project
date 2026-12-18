"use client";

import { useRef } from "react";
import { formatDuration, formatPrice } from "@/helpers/format";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartTotals } from "@/hooks/useCartTotals";
import { useHeightCssVar } from "@/hooks/useHeightCssVar";
import ContinueButton from "../flow/ContinueButton";
import ProfessionalLine from "./ProfessionalLine";
import styles from "./Cart.module.css";

/** Fixed summary bar at the bottom of the screen on mobile and tablet. */
export default function MobileCartBar() {
  const ref = useRef(null);
  const { totalPrice, totalMinutes, count } = useCartTotals();
  const { next } = useBookingStep();
  const isVisible = count > 0 && Boolean(next);

  useHeightCssVar(ref, "--mobileCartBar-height", isVisible);

  if (!isVisible) return null;

  const stats = [
    { label: "Services", value: count },
    { label: "Time", value: formatDuration(totalMinutes) },
    { label: "Total", value: formatPrice(totalPrice) },
  ];

  return (
    <div ref={ref} className={styles.mobileWrap} aria-label="Cart summary">
      <div className={styles.mobileBar}>
        <div className={styles.mobileTop}>
          <ProfessionalLine className={styles.mobileProfessional} />
          <div className={styles.mobileStats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.mobileStat}>
                <p className={styles.mobileStatLabel}>{stat.label}</p>
                <span className={styles.mobileStatValue}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.mobileBottom}>
          <ContinueButton />
        </div>
      </div>
    </div>
  );
}
