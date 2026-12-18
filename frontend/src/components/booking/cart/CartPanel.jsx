"use client";

import { formatPrice, pluralize } from "@/helpers/format";
import { useBookingStep } from "@/hooks/useBookingStep";
import { useCartTotals } from "@/hooks/useCartTotals";
import { useCartStore } from "@/store/cart.store";
import ContinueButton from "../flow/ContinueButton";
import CartItem from "./CartItem";
import ProfessionalLine from "./ProfessionalLine";
import styles from "./Cart.module.css";

/** Sticky cart beside the booking steps on desktop. */
export default function CartPanel() {
  const services = useCartStore((state) => state.services);
  const { totalPrice, count } = useCartTotals();
  const { next } = useBookingStep();
  const isEmpty = count === 0;

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h4 className={styles.title}>Your cart</h4>
          <ProfessionalLine />
        </div>
        <span className={styles.count}>{pluralize(count, "item")}</span>
      </div>

      <div className={styles.scrollArea}>
        <div className={styles.content}>
          {isEmpty ? (
            <div className={styles.empty}>
              <p className={styles.emptyText}>No Services Selected</p>
            </div>
          ) : (
            <div className={styles.list}>
              {services.map((service) => (
                <CartItem key={service.id} item={service} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* On the Confirm step the confirm panel takes over, so no total/Continue here. */}
      {!isEmpty && next && (
        <div className={styles.footer}>
          <div className={styles.totalRow}>
            <p className={styles.totalLabel}>Total</p>
            <p className={styles.totalValue}>{formatPrice(totalPrice)}</p>
          </div>
          <ContinueButton />
        </div>
      )}
    </div>
  );
}
