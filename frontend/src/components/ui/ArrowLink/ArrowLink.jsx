import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cx } from "@/helpers/dom";
import styles from "./ArrowLink.module.css";

/**
 * Pill-shaped link with an arrow ("Book Now" buttons across the landing page).
 * variant: "solid" (brand pill, white arrow bubble) · "glass" · "glassStrong" (translucent white,
 * brand arrow bubble) · "outline" (blush pill, plain arrow)
 */
export default function ArrowLink({ href, variant = "glass", className, children }) {
  const hasBubble = variant !== "outline";

  return (
    <Link href={href} className={cx(styles.link, styles[variant], className)}>
      <span className={styles.label}>{children}</span>
      {hasBubble ? (
        <span className={styles.bubble}>
          <ArrowRight className={styles.arrow} />
        </span>
      ) : (
        <ArrowRight className={styles.arrow} />
      )}
    </Link>
  );
}
