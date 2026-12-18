import Link from "next/link";
import { ANY_PROFESSIONAL } from "@/config/booking";
import { ROUTES } from "@/config/routes";
import { SHOP } from "@/config/shop";
import { SERVICES_BY_ID } from "@/content/services";
import { findStaffById } from "@/content/staff";
import { formatInstant } from "@/helpers/datetime";
import { formatDuration, formatPrice } from "@/helpers/format";
import ArrowLink from "@/components/ui/ArrowLink/ArrowLink";
import CheckBadge from "@/components/ui/CheckBadge/CheckBadge";
import PaymentBanner from "../summary/PaymentBanner";
import ServiceLineItems from "../summary/ServiceLineItems";
import SummaryCard from "../summary/SummaryCard";
import SummaryRow from "../summary/SummaryRow";
import summaryStyles from "../summary/Summary.module.css";
import styles from "./BookingConfirmation.module.css";

/** Turn stored service ids back into names, durations and prices from the catalogue. */
const toLineItems = (serviceIds) =>
  serviceIds.map((id) => {
    const service = SERVICES_BY_ID[id];
    return service
      ? { id, name: service.name, time: service.duration.to, price: service.price }
      : { id, name: id, time: 0, price: 0 };
  });

/** Confirmation shown after booking. Server Component. */
export default function BookingConfirmation({ booking }) {
  const { date, time } = formatInstant(booking.startAt);
  const professional = findStaffById(booking.professionalId)?.name ?? ANY_PROFESSIONAL.name;

  return (
    <div className={summaryStyles.layout}>
      <div className={`${summaryStyles.column} ${styles.page}`}>
        <header className={styles.header}>
          <CheckBadge />
          <h1 className={styles.title}>Appointment booked</h1>
          <p className={styles.subtitle}>You’re all set, {booking.customerName}. See you soon ✨</p>
        </header>

        <PaymentBanner />

        <SummaryCard title="Booking details">
          <ServiceLineItems services={toLineItems(booking.services)} />
          <SummaryRow label="Professional">{professional}</SummaryRow>
          <SummaryRow label="Date">{date}</SummaryRow>
          <SummaryRow label="Time">{time}</SummaryRow>
          <SummaryRow label="Location">{SHOP.address}</SummaryRow>
          {booking.notes && (
            <div className={summaryStyles.section}>
              <p className={summaryStyles.label}>Notes</p>
              <p className={summaryStyles.notesText}>{booking.notes}</p>
            </div>
          )}
        </SummaryCard>

        <SummaryCard>
          <div className={summaryStyles.totalRow}>
            <span>Total time</span>
            <strong>{formatDuration(booking.totalTime)}</strong>
          </div>
          <div className={summaryStyles.totalRow}>
            <span>Total price</span>
            <strong>{formatPrice(booking.totalPrice)}</strong>
          </div>
          <p className={styles.reference}>Booking reference: {booking.id.slice(0, 8).toUpperCase()}</p>
        </SummaryCard>

        <div className={styles.actions}>
          <ArrowLink href={ROUTES.bookings} variant="solid">
            Book another appointment
          </ArrowLink>
          <Link href={ROUTES.home} className={styles.homeLink}>
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
