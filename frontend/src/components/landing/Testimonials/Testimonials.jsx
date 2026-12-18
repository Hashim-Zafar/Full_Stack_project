import { TESTIMONIALS } from "@/content/landing";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import TestimonialCard from "./TestimonialCard";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={`container ${styles.section}`}>
      <div className={styles.header}>
        <SectionHeading title="Why they keep" accent="coming back" size="lg" />
      </div>

      <div className={styles.grid}>
        {TESTIMONIALS.map((testimonial) => (
          <TestimonialCard key={testimonial.id} {...testimonial} />
        ))}
      </div>
    </section>
  );
}
