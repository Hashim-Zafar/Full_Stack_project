import { SHOP } from "@/config/shop";
import styles from "./Summary.module.css";

export default function PaymentBanner() {
  return (
    <div className={styles.banner}>
      <span className={styles.bannerDot} aria-hidden="true" />
      <p className={styles.bannerText}>
        Payment method: <strong>{SHOP.paymentMethod}</strong>
      </p>
    </div>
  );
}
