import { Fragment } from "react";
import { SHOP_STATS } from "@/content/landing";
import styles from "./About.module.css";

/** Rating / experience / rebook figures. Stacked on mobile, one row from md up. */
export default function ShopStats() {
  return (
    <div className={styles.statsList}>
      {SHOP_STATS.map(({ icon: Icon, value, label }, index) => (
        <Fragment key={label}>
          {index > 0 && <div className={styles.statDivider} aria-hidden="true" />}
          <div data-reveal="" className={styles.stat}>
            <div className={styles.statValueRow}>
              <Icon className={styles.statIcon} />
              <span className={`display ${styles.statValue}`}>{value}</span>
            </div>
            <p className={styles.statLabel}>{label}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
