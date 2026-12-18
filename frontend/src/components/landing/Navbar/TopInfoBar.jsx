import { SHOP } from "@/config/shop";
import styles from "./Navbar.module.css";

/** Thin strip above the navbar with opening hours and contact details. */
export default function TopInfoBar() {
  return (
    <div className={styles.topBar}>
      <div className={styles.topBarInner}>
        <span className={styles.topBarItem}>{SHOP.hours}</span>

        <div className={styles.topBarContact}>
          <span className={styles.topBarItem}>{SHOP.phone}</span>
          <span className={styles.topBarItem}>{SHOP.address}</span>
        </div>
      </div>
    </div>
  );
}
