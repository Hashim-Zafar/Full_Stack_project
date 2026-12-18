import Image from "next/image";
import styles from "./Testimonials.module.css";

export default function TestimonialCard({ name, img, review }) {
  return (
    <figure className={styles.card}>
      <div className={`display ${styles.quoteMark}`} aria-hidden="true">
        66
      </div>
      <blockquote className={styles.review}>{review}</blockquote>
      <figcaption className={styles.name}>{name}</figcaption>

      <div className={styles.photoFrame}>
        <Image
          src={img}
          alt={`${name} at the salon`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={styles.photo}
        />
      </div>
    </figure>
  );
}
