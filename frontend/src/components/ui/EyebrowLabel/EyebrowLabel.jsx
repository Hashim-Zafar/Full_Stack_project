import { cx } from "@/helpers/dom";
import styles from "./EyebrowLabel.module.css";

/** Small accent-coloured label above a section title ("About Us", "Nailora Team"). */
export default function EyebrowLabel({ reveal = false, className, children }) {
  return (
    <p {...(reveal ? { "data-reveal": "" } : {})} className={cx(styles.eyebrow, className)}>
      {children}
    </p>
  );
}
