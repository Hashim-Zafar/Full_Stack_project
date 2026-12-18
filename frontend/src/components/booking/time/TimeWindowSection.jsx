import { cx } from "@/helpers/dom";
import { intervalLabel } from "@/helpers/format";
import styles from "./Time.module.css";

/** One part of the day (e.g. Morning) with its free ranges and slot buttons. */
export default function TimeWindowSection({ period, selectedSlot, onSelect }) {
  const { title, intervals, slots } = period;

  return (
    <section className={styles.window}>
      <div className={styles.windowHeader}>
        <div className={styles.windowTitleRow}>
          <div className={styles.windowTitle}>{title}</div>
          <div className={styles.badge}>{slots.length} slots</div>
        </div>

        {intervals.length > 0 && (
          <div className={styles.ranges}>
            {intervals.map((interval) => (
              <span key={interval.join("-")} className={styles.range}>
                {intervalLabel(interval)}
              </span>
            ))}
          </div>
        )}
      </div>

      {slots.length === 0 ? (
        <div className={styles.empty}>No availability.</div>
      ) : (
        <div className={styles.slotViewport} aria-label={`${title} available slots`}>
          <div className={styles.slotGrid}>
            {slots.map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={selectedSlot === slot}
                onClick={() => onSelect(slot)}
                className={cx(styles.slot, selectedSlot === slot && styles.slotSelected)}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
