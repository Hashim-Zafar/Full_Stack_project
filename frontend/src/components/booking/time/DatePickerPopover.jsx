"use client";

import { useCallback, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import { CalendarDays } from "lucide-react";
import { BOOKING_DAYS_AHEAD } from "@/config/booking";
import { addDays, dateKeyToLocalDate, toDateKey, todayDateKey } from "@/helpers/datetime";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { useCartStore } from "@/store/cart.store";
import IconButton from "@/components/ui/IconButton/IconButton";
import styles from "./Time.module.css";

/** Calendar button that opens a month picker. Past days and days beyond the booking window are disabled. */
export default function DatePickerPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const selectedDateKey = useCartStore((state) => state.selectedDateKey);
  const setSelectedDateKey = useCartStore((state) => state.setSelectedDateKey);

  const close = useCallback(() => setIsOpen(false), []);
  useOutsideClick(containerRef, close, isOpen);
  useEscapeKey(close, isOpen);

  const today = dateKeyToLocalDate(todayDateKey());

  const handleSelect = (date) => {
    if (!date) return;
    setSelectedDateKey(toDateKey(date));
    close();
  };

  return (
    <div ref={containerRef} className={styles.pickerAnchor}>
      <IconButton label="Choose a date" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        <CalendarDays size={20} />
      </IconButton>

      {isOpen && (
        <div className={styles.popover}>
          <DayPicker
            mode="single"
            showOutsideDays
            disabled={[{ before: today }, { after: addDays(today, BOOKING_DAYS_AHEAD) }]}
            selected={selectedDateKey ? dateKeyToLocalDate(selectedDateKey) : undefined}
            defaultMonth={selectedDateKey ? dateKeyToLocalDate(selectedDateKey) : today}
            onSelect={handleSelect}
          />
          <div className={styles.popoverFooter}>
            <button type="button" onClick={close} className={styles.popoverClose}>
              Close
            </button>
            <button type="button" onClick={close} className={styles.popoverDone}>
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
