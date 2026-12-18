import styles from "./Summary.module.css";

/** Label on the left, bold value on the right. */
export default function SummaryRow({ label, children }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{children}</span>
    </div>
  );
}
