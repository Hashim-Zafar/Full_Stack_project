"use client";

import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import styles from "./CancelBookingModal.module.css";

const TITLE_ID = "cancel-booking-title";

/** "Cancel booking?" confirmation shown when closing the booking flow. */
export default function CancelBookingModal({ open, onKeepBooking, onCancelBooking }) {
  return (
    <Modal
      open={open}
      onClose={onKeepBooking}
      labelledBy={TITLE_ID}
      backdrop="solid"
      layer="dialog"
      className={styles.card}
    >
      <h3 id={TITLE_ID} className={styles.title}>
        Cancel booking?
      </h3>
      <p className={styles.description}>If you cancel now, your current selections will be lost.</p>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onKeepBooking}>
          Continue booking
        </Button>
        <Button variant="danger" onClick={onCancelBooking} autoFocus>
          Yes, cancel
        </Button>
      </div>
    </Modal>
  );
}
