import TimeDateTopBar from "@/components/booking/time/TimeDateTopBar";
import DateStrip from "@/components/booking/time/DateStrip";
import AvailableTimes from "@/components/booking/time/AvailableTimes";
import styles from "@/components/booking/time/Time.module.css";

/** Step 3 — choose a date and a free start time. */
export default function TimeDateStepPage() {
  return (
    <div className={styles.page}>
      <TimeDateTopBar />
      <DateStrip />
      <AvailableTimes />
    </div>
  );
}
