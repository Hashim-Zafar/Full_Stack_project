"use client";

import { formatDateKey } from "@/helpers/datetime";
import { minuteToTimeLabel } from "@/helpers/format";
import { useCartStore } from "@/store/cart.store";
import PaymentBanner from "../summary/PaymentBanner";
import ServiceLineItems from "../summary/ServiceLineItems";
import SummaryCard from "../summary/SummaryCard";
import SummaryRow from "../summary/SummaryRow";
import summaryStyles from "../summary/Summary.module.css";
import NotesField from "./NotesField";
import ConfirmPanel from "./ConfirmPanel";

/** Step 4 — review the booking, add a note, confirm. */
export default function ConfirmStep() {
  const services = useCartStore((state) => state.services);
  const professionalName = useCartStore((state) => state.selectedProfessionalName);
  const dateKey = useCartStore((state) => state.selectedDateKey);
  const selectedTime = useCartStore((state) => state.selectedTime);

  return (
    <div className={summaryStyles.layout}>
      <div className={summaryStyles.column}>
        <PaymentBanner />

        <SummaryCard title="Order details">
          <ServiceLineItems services={services} />
          <SummaryRow label="Professional">{professionalName}</SummaryRow>
          <SummaryRow label="Date">{dateKey ? formatDateKey(dateKey) : "—"}</SummaryRow>
          <SummaryRow label="Time">{selectedTime !== null ? minuteToTimeLabel(selectedTime) : "—"}</SummaryRow>
          <NotesField />
        </SummaryCard>

        <ConfirmPanel />
      </div>
    </div>
  );
}
