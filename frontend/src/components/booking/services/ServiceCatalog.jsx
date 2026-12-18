import { SERVICE_CATEGORIES } from "@/content/services";
import ScrollSpy from "./ScrollSpy";
import ServiceCard from "./ServiceCard";
import styles from "./Services.module.css";

const SECTION_IDS = SERVICE_CATEGORIES.map((category) => category.id);

/** All services grouped by category. Server-rendered; each card's add button is interactive. */
export default function ServiceCatalog() {
  return (
    <div className={styles.catalog}>
      <ScrollSpy sectionIds={SECTION_IDS} />

      {SERVICE_CATEGORIES.map((category) => (
        <div key={category.id} id={category.id} className={styles.category}>
          <h2>{category.name}</h2>
          {category.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ))}
    </div>
  );
}
