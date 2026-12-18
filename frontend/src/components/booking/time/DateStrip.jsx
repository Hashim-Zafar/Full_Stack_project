"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BOOKING_DAYS_AHEAD } from "@/config/booking";
import { buildDayRange, dateKeyToLocalDate, isSameDay, toDateKey, todayDateKey } from "@/helpers/datetime";
import { cx } from "@/helpers/dom";
import { useCartStore } from "@/store/cart.store";
import IconButton from "@/components/ui/IconButton/IconButton";
import styles from "./Time.module.css";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SCROLL_STEP_PX = 260;

const monthLabel = (date) => date.toLocaleString("en-GB", { month: "long", year: "numeric" });

/** Horizontal strip of the next 40 days. The month heading follows the scroll position. */
export default function DateStrip() {
  const scrollerRef = useRef(null);
  const selectedDateKey = useCartStore((state) => state.selectedDateKey);
  const setSelectedDateKey = useCartStore((state) => state.setSelectedDateKey);

  const todayKey = todayDateKey();
  const days = useMemo(() => buildDayRange(dateKeyToLocalDate(todayKey), BOOKING_DAYS_AHEAD), [todayKey]);
  const selectedDate = dateKeyToLocalDate(selectedDateKey ?? todayKey);
  const [visibleMonth, setVisibleMonth] = useState(() => monthLabel(selectedDate));

  // Update the month label to the first day visible in the scroller.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const updateMonth = () => {
      const buttons = [...scroller.querySelectorAll("[data-day-index]")];
      const firstVisible = buttons.find((button) => button.offsetLeft + button.offsetWidth > scroller.scrollLeft);
      const day = days[Number(firstVisible?.dataset.dayIndex ?? 0)];
      if (day) setVisibleMonth(monthLabel(day));
    };

    updateMonth();
    scroller.addEventListener("scroll", updateMonth, { passive: true });
    return () => scroller.removeEventListener("scroll", updateMonth);
  }, [days]);

  const scrollBy = (direction) =>
    scrollerRef.current?.scrollBy({ left: direction * SCROLL_STEP_PX, behavior: "smooth" });

  return (
    <div className={styles.strip}>
      <div className={styles.stripHeader}>
        <p className={styles.month}>{visibleMonth}</p>
        <div className={styles.stripControls}>
          <IconButton label="Earlier dates" size="md" onClick={() => scrollBy(-1)}>
            <ChevronLeft className={styles.chevron} />
          </IconButton>
          <IconButton label="Later dates" size="md" onClick={() => scrollBy(1)}>
            <ChevronRight className={styles.chevron} />
          </IconButton>
        </div>
      </div>

      <div ref={scrollerRef} className={styles.stripScroller}>
        <div className={styles.stripRow}>
          {days.map((day, index) => {
            const isSelected = isSameDay(day, selectedDate);
            return (
              <button
                key={day.getTime()}
                type="button"
                data-day-index={index}
                aria-pressed={isSelected}
                aria-label={day.toDateString()}
                onClick={() => setSelectedDateKey(toDateKey(day))}
                className={styles.dayButton}
              >
                <span className={cx(styles.dayCircle, isSelected && styles.dayCircleSelected)}>{day.getDate()}</span>
                <span className={styles.dayLabel}>{WEEKDAY_LABELS[day.getDay()]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
