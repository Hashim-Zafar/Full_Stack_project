import { FOUNDATION_CARDS } from "@/content/services";
import Doodles from "./Doodles";
import FoundationCard from "./FoundationCard";
import styles from "./Foundation.module.css";

/** Category overview: three cards linking to the service lists below. */
export default function Foundation() {
  return (
    <section className={styles.section} aria-label="Our services">
      <div className={styles.inner}>
        <header className={styles.header}>
          <Doodles />
          <h2 className={styles.title}>
            The foundation <br />
            <span className={styles.titleAccent}>of great nails</span>
          </h2>
        </header>

        <div className={styles.grid}>
          {FOUNDATION_CARDS.map((card) => (
            <FoundationCard key={card.id} {...card} />
          ))}
        </div>

        <p className={styles.note}>
          Our most-loved treatments, crafted to refresh, relax, and leave you polished to perfection.
        </p>
      </div>
    </section>
  );
}
