import { formatPrice } from "@/helpers/format";
import styles from "./Services.module.css";

/** One category (e.g. Manicures) with its services and prices in two columns. */
export default function ServiceCategoryList({ category }) {
  return (
    <div id={category.id}>
      <div className={styles.categoryHeader}>
        <span className={styles.categoryMark} aria-hidden="true">
          <span className={styles.categoryDot} />
        </span>
        <span>{category.name}</span>
      </div>

      <div className={styles.categoryDivider} />

      <ul className={styles.priceGrid}>
        {category.services.map((service) => (
          <li key={service.id} className={styles.priceRow}>
            <p className={`display ${styles.priceText}`}>{service.name}</p>
            <p className={`display ${styles.priceText} ${styles.priceValue}`}>{formatPrice(service.price)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
