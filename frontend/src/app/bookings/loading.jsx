import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./loading.module.css";

/** Placeholder while a booking step loads (header and steps come from the layout). */
export default function BookingsLoading() {
  return (
    <div className={styles.stack}>
      <Skeleton height={48} />
      <Skeleton height={120} />
      <Skeleton height={120} />
    </div>
  );
}
