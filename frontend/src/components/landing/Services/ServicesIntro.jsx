import { ROUTES } from "@/config/routes";
import Reveal from "@/components/motion/Reveal";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import styles from "./Services.module.css";

export default function ServicesIntro() {
  return (
    <div className={`container ${styles.intro}`}>
      <Reveal duration={1.8} className={styles.introHeading}>
        <SectionHeading title="Services that" accent="speak your style" size="md" reveal />
      </Reveal>

      <Reveal duration={1.8} className={styles.introCopy}>
        <p data-reveal="" className={styles.introText}>
          Style that fits your schedule, <br />
          your energy, and your aesthetic.
        </p>
        <div data-reveal="" className={styles.introCta}>
          <ArrowLink href={ROUTES.bookings} variant="outline">
            Book Now
          </ArrowLink>
        </div>
      </Reveal>
    </div>
  );
}
