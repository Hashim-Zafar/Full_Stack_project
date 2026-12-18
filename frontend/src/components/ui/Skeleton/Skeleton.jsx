import { cx } from "@/helpers/dom";
import styles from "./Skeleton.module.css";

/** Grey pulsing placeholder while content loads. */
export default function Skeleton({ height, width = "100%", className }) {
  return <div aria-hidden="true" className={cx(styles.skeleton, className)} style={{ height, width }} />;
}
