import styles from "./LoadingDots.module.css";

/** Animated "..." used inside buttons and loading overlays. */
export default function LoadingDots({ label = "Loading" }) {
  return (
    <span className={styles.dots} role="status">
      <span className="srOnly">{label}</span>
    </span>
  );
}
