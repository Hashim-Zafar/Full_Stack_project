import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./Time.module.css";

export default function TimesSkeleton() {
  return (
    <div className={styles.skeleton}>
      <Skeleton height={32} width={160} />
      <Skeleton height={112} />
      <Skeleton height={112} />
      <Skeleton height={112} />
    </div>
  );
}
