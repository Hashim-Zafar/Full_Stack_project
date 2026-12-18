import ServiceTabs from "@/components/booking/services/ServiceTabs";
import ServiceCatalog from "@/components/booking/services/ServiceCatalog";
import BookingNotice from "@/components/booking/feedback/BookingNotice";
import styles from "@/components/booking/services/Services.module.css";

/** Step 1 — pick services. `?error=` is set when sign-in or a pending booking failed. */
export default async function ServicesStepPage({ searchParams }) {
  const { error } = await searchParams;

  return (
    <section className={styles.page}>
      <BookingNotice code={error} />
      <ServiceTabs />
      <ServiceCatalog />
    </section>
  );
}
