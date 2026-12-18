import styles from "./StatusPage.module.css";

/** Centered message page used for "not found" and unexpected errors. */
export default function StatusPage({ title, message, children }) {
  return (
    <main className={`container ${styles.page}`}>
      <div className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.message}>{message}</p>
        {children}
      </div>
    </main>
  );
}
