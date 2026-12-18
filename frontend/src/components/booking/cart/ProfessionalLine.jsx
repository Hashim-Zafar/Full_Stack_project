"use client";

import { cx } from "@/helpers/dom";
import { useCartStore } from "@/store/cart.store";
import styles from "./Cart.module.css";

/** "Professional: Isla" line used by both the desktop cart and the mobile bar. */
export default function ProfessionalLine({ className }) {
  const name = useCartStore((state) => state.selectedProfessionalName);

  return (
    <p className={cx(styles.professionalLine, className)}>
      Professional: <span className={styles.professionalValue}>{name}</span>
    </p>
  );
}
