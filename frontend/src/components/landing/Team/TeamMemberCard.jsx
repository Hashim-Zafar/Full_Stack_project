import Image from "next/image";
import styles from "./Team.module.css";

export default function TeamMemberCard({ name, details, img }) {
  return (
    <article className={styles.card}>
      <div className={styles.photoFrame}>
        <Image src={img} alt={name} fill sizes="(min-width: 768px) 33vw, 100vw" className={styles.photo} />
      </div>
      <div className={styles.caption}>
        <p className={`display ${styles.name}`}>{name}</p>
        <p className={styles.role}>{details}</p>
      </div>
    </article>
  );
}
