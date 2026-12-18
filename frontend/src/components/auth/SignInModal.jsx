"use client";

import { useState } from "react";
import { ROUTES } from "@/config/routes";
import { signInWithGoogle } from "@/lib/auth";
import Button from "@/components/ui/Button/Button";
import Modal from "@/components/ui/Modal/Modal";
import styles from "./SignInModal.module.css";

const TITLE_ID = "sign-in-title";

/** Asks the customer to sign in with Google before the booking is saved. */
export default function SignInModal({ open, onClose }) {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogle = async () => {
    setIsRedirecting(true);
    setError(null);
    try {
      await signInWithGoogle(ROUTES.authComplete);
    } catch {
      setIsRedirecting(false);
      setError("Couldn’t open Google sign-in. Please try again.");
    }
  };

  return (
    <Modal open={open} onClose={onClose} backdrop="dark" labelledBy={TITLE_ID} className={styles.card}>
      <div className={styles.header}>
        <h2 id={TITLE_ID} className={styles.title}>
          Sign in to continue
        </h2>
        <p className={styles.subtitle}>Please sign in to confirm your booking</p>
      </div>

      <Button variant="soft" onClick={handleGoogle} isLoading={isRedirecting}>
        Continue with Google
      </Button>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      <div className={styles.divider} />

      <button type="button" onClick={onClose} className={styles.cancel}>
        Cancel
      </button>
    </Modal>
  );
}
