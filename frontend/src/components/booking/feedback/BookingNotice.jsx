import styles from "./Feedback.module.css";

/** Messages for the `?error=` codes the sign-in flow can send back. */
const MESSAGES = {
  signin_failed: "Google sign-in didn’t complete. Please choose your services again and retry.",
  missing_booking: "We couldn’t find the booking you were confirming. Please choose your services again.",
};

/** Small banner shown above the services list after a failed sign-in. Server Component. */
export default function BookingNotice({ code }) {
  const message = MESSAGES[code];
  if (!message) return null;

  return (
    <div role="alert" className={styles.notice}>
      <span className={styles.noticeDot} aria-hidden="true" />
      <p className={styles.noticeText}>{message}</p>
    </div>
  );
}
