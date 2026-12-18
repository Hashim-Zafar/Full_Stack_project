import Image from "next/image";
import { FOUNDER_QUOTE } from "@/content/landing";
import styles from "./About.module.css";

/** Studio photo with the founder's quote on a frosted card. */
export default function FounderQuote() {
  return (
    <div className={styles.photoFrame}>
      <Image
        src="/images/about.avif"
        alt="Inside the Nailora studio"
        fill
        priority
        sizes="(min-width: 768px) 560px, 100vw"
        className={styles.photo}
        data-parallax=""
      />
      <div className={styles.photoShade} aria-hidden="true" />

      <div className={styles.quoteLayer}>
        <figure className={styles.quoteCard}>
          <blockquote className={`display ${styles.quote}`}>“{FOUNDER_QUOTE.quote}”</blockquote>

          <figcaption className={styles.author}>
            <Image
              src={FOUNDER_QUOTE.img}
              alt={FOUNDER_QUOTE.name}
              width={34}
              height={34}
              className={styles.authorAvatar}
            />
            <div className={styles.authorText}>
              <p className={styles.authorName}>{FOUNDER_QUOTE.name}</p>
              <p className={styles.authorRole}>{FOUNDER_QUOTE.role}</p>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
