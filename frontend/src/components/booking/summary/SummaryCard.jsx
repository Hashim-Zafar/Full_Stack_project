import styles from "./Summary.module.css";

/** Rounded blush card used for booking summaries. */
export default function SummaryCard({ title, as: Tag = "section", children }) {
  return (
    <Tag className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {children}
    </Tag>
  );
}
