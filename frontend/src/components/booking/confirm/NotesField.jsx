"use client";

import { useId } from "react";
import { NOTES_MAX_LENGTH } from "@/config/booking";
import { useCartStore } from "@/store/cart.store";
import styles from "../summary/Summary.module.css";

/** Optional note for the professional, kept in the cart store. */
export default function NotesField() {
  const id = useId();
  const note = useCartStore((state) => state.customerNote);
  const setNote = useCartStore((state) => state.setCustomerNote);

  return (
    <div className={styles.section}>
      <label htmlFor={id} className={styles.label}>
        Notes (optional)
      </label>
      <textarea
        id={id}
        rows={4}
        maxLength={NOTES_MAX_LENGTH}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        placeholder="Add any notes for the professional…"
        className={styles.notes}
      />
    </div>
  );
}
