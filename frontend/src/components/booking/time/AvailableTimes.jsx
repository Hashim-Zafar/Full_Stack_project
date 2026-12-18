"use client";

import { hhmmToMinute, minuteToHHMM } from "@/helpers/format";
import { useAvailability } from "@/hooks/useAvailability";
import { useCartTotals } from "@/hooks/useCartTotals";
import { useCartStore } from "@/store/cart.store";
import LoadingDots from "@/components/ui/LoadingDots/LoadingDots";
import TimesSkeleton from "./TimesSkeleton";
import TimeWindowSection from "./TimeWindowSection";
import styles from "./Time.module.css";

/** Free start times for the chosen professional and date, grouped Morning / Noon / Evening. */
export default function AvailableTimes() {
  const professionalId = useCartStore((state) => state.selectedProfessionalId);
  const dateKey = useCartStore((state) => state.selectedDateKey);
  const selectedTime = useCartStore((state) => state.selectedTime);
  const setSelectedTime = useCartStore((state) => state.setSelectedTime);
  const { totalMinutes } = useCartTotals();

  const { windows, isLoading, error } = useAvailability({ professionalId, dateKey, durationMinutes: totalMinutes });
  const selectedSlot = selectedTime === null ? null : minuteToHHMM(selectedTime);

  if (error && !windows) {
    return (
      <p role="alert" className={styles.error}>
        {error}
      </p>
    );
  }

  if (!windows) return <TimesSkeleton />;

  return (
    <div className={styles.timesWrap}>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}

      <div className={styles.windows}>
        {windows.map((period) => (
          <TimeWindowSection
            key={period.key}
            period={period}
            selectedSlot={selectedSlot}
            onSelect={(slot) => setSelectedTime(hhmmToMinute(slot))}
          />
        ))}
      </div>

      {isLoading && (
        <div className={styles.loadingOverlay}>
          <LoadingDots label="Loading times" />
        </div>
      )}
    </div>
  );
}
