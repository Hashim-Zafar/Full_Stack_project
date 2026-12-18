"use client";

import { Check, Plus } from "lucide-react";
import { cx } from "@/helpers/dom";
import { formatPrice } from "@/helpers/format";
import { useCartStore } from "@/store/cart.store";
import styles from "./Services.module.css";

/** One service with an add/remove toggle. The booking reserves the longest duration. */
export default function ServiceCard({ service }) {
  const { id, name, details, price, duration } = service;
  const isInCart = useCartStore((state) => state.services.some((item) => item.id === id));
  const addService = useCartStore((state) => state.addService);
  const removeService = useCartStore((state) => state.removeService);

  const toggle = () => (isInCart ? removeService(id) : addService({ id, name, details, price, time: duration.to }));

  return (
    <div className={styles.card}>
      <div className={styles.cardText}>
        <h4>{name}</h4>
        <p className={styles.softText}>
          {duration.from} mins - {duration.to} mins
        </p>
        <p className={styles.softText}>{details}</p>
      </div>

      <p className={styles.price}>from {formatPrice(price)}</p>

      <button
        type="button"
        onClick={toggle}
        aria-pressed={isInCart}
        aria-label={isInCart ? `Remove ${name} from cart` : `Add ${name} to cart`}
        className={cx(styles.toggle, isInCart && styles.toggleActive)}
      >
        {isInCart ? <Check className={styles.toggleIcon} /> : <Plus className={styles.toggleIcon} />}
      </button>
    </div>
  );
}
