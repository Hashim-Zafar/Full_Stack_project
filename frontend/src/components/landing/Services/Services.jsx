import { SERVICE_CATEGORIES } from "@/content/services";
import ServicesIntro from "./ServicesIntro";
import ServiceCategoryList from "./ServiceCategoryList";
import styles from "./Services.module.css";

/** Full price list, one block per category. */
export default function Services() {
  return (
    <section id="services" className={`container ${styles.section}`}>
      <ServicesIntro />
      {SERVICE_CATEGORIES.map((category) => (
        <ServiceCategoryList key={category.id} category={category} />
      ))}
    </section>
  );
}
