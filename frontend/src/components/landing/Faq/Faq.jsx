import { ROUTES } from "@/config/routes";
import { FAQS } from "@/content/landing";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import FaqItem from "./FaqItem";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className={`container ${styles.section}`}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <SectionHeading title="Everything you" accent="might wonder" size="xxl" />
          <div className={styles.cta}>
            <ArrowLink href={ROUTES.bookings} variant="glass">
              Book Now
            </ArrowLink>
          </div>
        </div>

        <div className={styles.list}>
          {FAQS.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
