import Image from "next/image";
import { ROUTES } from "@/config/routes";
import { PROMO_FEATURES } from "@/content/landing";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import FeaturePill from "./FeaturePill";
import styles from "./SpecialOffer.module.css";

/** Full-width promo banner with feature pills. */
export default function SpecialOffer() {
  return (
    <section className={`container ${styles.section}`}>
      <div className={styles.banner}>
        <div className={styles.media}>
          <Image
            src="/images/special-offer.avif"
            alt="Freshly finished manicure"
            fill
            priority
            sizes="100vw"
            className={styles.photo}
          />
          <div className={styles.shade} aria-hidden="true" />

          <div className={styles.content}>
            <SectionHeading title="Chic nails," accent="special price" size="xxl" tone="inverse" />
            <p className={styles.text}>
              Treat yourself to 15% off <br />
              your next appointment.
            </p>
            <div className={styles.cta}>
              <ArrowLink href={ROUTES.bookings} variant="glassStrong">
                Book Now
              </ArrowLink>
            </div>
          </div>

          <div className={styles.features}>
            <div className={styles.featureList}>
              {PROMO_FEATURES.map((feature) => (
                <FeaturePill key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
