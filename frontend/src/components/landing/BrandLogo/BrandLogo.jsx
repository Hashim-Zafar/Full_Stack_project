import { SHOP } from "@/config/shop";
import { cx } from "@/helpers/dom";
import styles from "./BrandLogo.module.css";

/** Dot mark + shop name. tone: "default" (navbar) · "inverse" (dark footer) */
export default function BrandLogo({ tone = "default" }) {
  return (
    <span className={cx(styles.logo, styles[tone])}>
      <span className={styles.mark} aria-hidden="true">
        <span className={styles.dot} />
      </span>
      <span className={styles.name}>{SHOP.name}</span>
    </span>
  );
}
