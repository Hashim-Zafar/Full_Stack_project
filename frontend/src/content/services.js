/**
 * Service catalogue. Prices are in PKR (Islamabad salon market rates).
 * `duration.from / to` are minutes; bookings reserve the upper bound (`to`).
 * Ids are stored with each booking, so do not rename them once live.
 * `navLabel` is the short name used in the booking page's category tabs.
 */
export const SERVICE_CATEGORIES = [
  {
    id: "manicures",
    name: "Manicures",
    navLabel: "Manicures",
    services: [
      {
        id: "manicures-classic-manicure",
        name: "Classic Manicure",
        duration: { from: 25, to: 30 },
        price: 1800,
        details: "Shape, cuticle care and polish",
      },
      {
        id: "manicures-french-manicure",
        name: "French Manicure",
        duration: { from: 45, to: 60 },
        price: 2500,
        details: "Clean white tips with a natural base",
      },
      {
        id: "manicures-russian-manicure",
        name: "Russian Manicure",
        duration: { from: 20, to: 30 },
        price: 3000,
        details: "Precise dry cuticle work for a sharp finish",
      },
      {
        id: "manicures-spa-manicure",
        name: "Spa manicure",
        duration: { from: 60, to: 90 },
        price: 3500,
        details: "Soak, scrub, mask and massage",
      },
      {
        id: "manicures-express-manicure",
        name: "Express Manicure",
        duration: { from: 90, to: 120 },
        price: 1500,
        details: "Tidy shape and polish",
      },
      {
        id: "manicures-non-toxic-manicure",
        name: "Non-Toxic Manicure",
        duration: { from: 30, to: 45 },
        price: 2800,
        details: "Gentle, low-chemical products",
      },
      {
        id: "manicures-delux-manicure",
        name: "Delux Manicure",
        duration: { from: 30, to: 45 },
        price: 4000,
        details: "Paraffin treatment with full spa care",
      },
      {
        id: "manicures-natural-manicure",
        name: "Natural Manicure",
        duration: { from: 30, to: 45 },
        price: 2000,
        details: "Buff and shine, no colour",
      },
    ],
  },
  {
    id: "pedicures",
    name: "Pedicures",
    navLabel: "Pedicures",
    services: [
      {
        id: "pedicure-classic-pedicure",
        name: "Classic Pedicure",
        duration: { from: 40, to: 50 },
        price: 2200,
        details: "Soak, shape, cuticle care and polish",
      },
      {
        id: "pedicure-silk-shoes",
        name: "Silk Shoes",
        duration: { from: 60, to: 90 },
        price: 4500,
        details: "Deep-moisture wrap for soft feet",
      },
      {
        id: "pedicure-spa-pedicure",
        name: "Spa Pedicure",
        duration: { from: 90, to: 120 },
        price: 4000,
        details: "Scrub, mask and extended massage",
      },
      {
        id: "pedicure-delux-pedicure",
        name: "Delux Pedicure",
        duration: { from: 20, to: 25 },
        price: 5000,
        details: "Paraffin treatment with full spa care",
      },
    ],
  },
  {
    id: "nails",
    name: "Get Nails",
    navLabel: "Nails",
    services: [
      {
        id: "nails-gel-manicure",
        name: "Gel Manicure",
        duration: { from: 30, to: 45 },
        price: 3500,
        details: "Long-lasting gel colour on hands",
      },
      {
        id: "nails-gel-overlay",
        name: "Gel Overlay",
        duration: { from: 45, to: 60 },
        price: 4500,
        details: "Strengthening gel over natural nails",
      },
      {
        id: "nails-gel-pedicure",
        name: "Gel-pedicure",
        duration: { from: 60, to: 75 },
        price: 4000,
        details: "Long-lasting gel colour on toes",
      },
      {
        id: "nails-builder-gel",
        name: "Builder Gel",
        duration: { from: 50, to: 65 },
        price: 5500,
        details: "Structured gel for strength and shape",
      },
      {
        id: "nails-get-extensions",
        name: "Get Extensions",
        duration: { from: 60, to: 80 },
        price: 7000,
        details: "Full set of gel extensions",
      },
      {
        id: "nails-nail-art",
        name: "Get Nail Art",
        duration: { from: 60, to: 80 },
        price: 1500,
        details: "Custom designs on your set",
      },
    ],
  },
];

/** Flat lookup: service id → service. */
export const SERVICES_BY_ID = Object.fromEntries(
  SERVICE_CATEGORIES.flatMap((category) => category.services).map((service) => [service.id, service]),
);

/** Category cards in the "foundation" section of the landing page. */
export const FOUNDATION_CARDS = [
  { id: "manicures", title: "Manicures" },
  { id: "pedicures", title: "Pedicures" },
  { id: "nails", title: "Gel Nails" },
].map((card) => ({
  ...card,
  countLabel: `${SERVICE_CATEGORIES.find((category) => category.id === card.id).services.length} services`,
}));
