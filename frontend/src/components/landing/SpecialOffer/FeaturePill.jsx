import styles from "./SpecialOffer.module.css";

export default function FeaturePill({ icon: Icon, title, subtitle }) {
  return (
    <div className={styles.pill}>
      <div className={styles.pillIcon}>
        <Icon className={styles.pillIconSvg} />
      </div>
      <div className={styles.pillText}>
        <p className={`display ${styles.pillTitle}`}>{title}</p>
        <p className={styles.pillSubtitle}>{subtitle}</p>
      </div>
    </div>
  );
}
