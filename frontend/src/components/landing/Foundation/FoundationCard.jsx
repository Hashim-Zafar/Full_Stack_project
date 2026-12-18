import styles from "./Foundation.module.css";

export default function FoundationCard({ id, title, countLabel }) {
  return (
    <a href={`#${id}`} className={styles.cardLink}>
      <article className={styles.card}>
        <div className={styles.cardIcon} aria-hidden="true">
          <span className={styles.cardIconDot} />
        </div>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardCount}>{countLabel}</p>
      </article>
    </a>
  );
}
