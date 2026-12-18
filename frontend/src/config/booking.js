/**
 * The booking flow, in order. Used by the header, step links, continue button and route guard.
 * `label` is the breadcrumb text, `title` the page heading.
 */
export const BOOKING_STEPS = [
  { key: "services", label: "Services", title: "Services", href: "/bookings" },
  { key: "staff", label: "Sales Person", title: "Sales Person", href: "/bookings/sales-person" },
  { key: "time", label: "Time Date", title: "Time & Date", href: "/bookings/time-date" },
  { key: "confirm", label: "Confirm", title: "Confirm", href: "/bookings/confirm" },
];

/** Sent to the API when the customer lets the salon choose the professional. */
export const ANY_PROFESSIONAL = {
  id: "any",
  name: "Any professional",
  details: "For maximum availability",
};

/** How many days ahead the date strip shows. */
export const BOOKING_DAYS_AHEAD = 40;

/** Max characters for the note to the professional. */
export const NOTES_MAX_LENGTH = 600;

/** How long the success animation plays before showing the confirmation page. */
export const SUCCESS_OVERLAY_MS = 1400;
