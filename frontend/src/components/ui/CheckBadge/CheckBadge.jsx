import { cx } from "@/helpers/dom";
import styles from "./CheckBadge.module.css";

/** Round badge with a tick. `animated` pops the badge and draws the tick. */
export default function CheckBadge({ animated = false }) {
  return (
    <div className={cx(styles.badge, animated && styles.animated)} aria-hidden="true">
      <svg viewBox="0 0 24 24" className={styles.icon}>
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  );
}
