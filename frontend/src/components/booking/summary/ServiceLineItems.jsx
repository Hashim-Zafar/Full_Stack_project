import { formatDuration, formatPrice } from "@/helpers/format";
import styles from "./Summary.module.css";

/** List of booked services: name, duration and price. `services`: { id, name, time, price }[] */
export default function ServiceLineItems({ services }) {
  return (
    <div className={styles.section}>
      <p className={styles.label}>Services</p>
      <ul className={styles.services}>
        {services.map((service) => (
          <li key={service.id} className={styles.serviceItem}>
            <div>
              <p className={styles.serviceName}>{service.name}</p>
              <p className={styles.serviceMeta}>{formatDuration(service.time)}</p>
            </div>
            <p className={styles.servicePrice}>{formatPrice(service.price)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
