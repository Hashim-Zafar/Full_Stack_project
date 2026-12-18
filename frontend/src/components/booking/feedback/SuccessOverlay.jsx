"use client";

import CheckBadge from "@/components/ui/CheckBadge/CheckBadge";
import Modal from "@/components/ui/Modal/Modal";
import styles from "./Feedback.module.css";

const TITLE_ID = "booking-success-title";

/** Animated tick shown for a moment after a booking is created. */
export default function SuccessOverlay({ show }) {
  return (
    <Modal
      open={show}
      onClose={() => {}}
      dismissible={false}
      backdrop="dark"
      labelledBy={TITLE_ID}
      className={styles.successCard}
    >
      <CheckBadge animated />

      <h3 id={TITLE_ID} className={styles.successTitle}>
        Appointment booked
      </h3>
      <p className={styles.successText}>You’re all set. See you soon ✨</p>

      <div className={styles.progressTrack}>
        <div className={styles.progressFill} />
      </div>
    </Modal>
  );
}
