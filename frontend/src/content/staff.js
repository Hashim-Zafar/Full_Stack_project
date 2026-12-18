/**
 * The team. `id` must match `professional_id` in the database
 * (working_hours, time_off and bookings tables).
 */
export const STAFF = [
  { id: "isla", name: "Isla", details: "Nail Technician", img: "/images/artist_1.avif" },
  { id: "sarah", name: "Sarah", details: "Nail Technician", img: "/images/artist_2.avif" },
  { id: "olivia", name: "Olivia", details: "Nail Technician", img: "/images/artist_3.avif" },
];

export const findStaffById = (id) => STAFF.find((member) => member.id === id) ?? null;

/** Shown in the staff profile modal. */
export const STAFF_PROFILE = {
  chips: ["7+ years experience", "Nail art specialist", "Consultation-first"],
  about:
    "I focus on clean, natural-looking results and healthy nails. I’ll guide you through the shape, length and finish that suit your hands and lifestyle, so your set looks great and lasts.",
  rating: 4.9,
  reviewCount: 128,
  reviews: [
    {
      id: "r1",
      name: "Ayesha",
      rating: 5,
      date: "Jan 2026",
      text: "Super friendly and really understood what I wanted. Clean work and great finish.",
    },
    {
      id: "r2",
      name: "Mina",
      rating: 5,
      date: "Dec 2025",
      text: "Very professional. Quick but careful. I’ll definitely book again.",
    },
    {
      id: "r3",
      name: "Hannah",
      rating: 4,
      date: "Nov 2025",
      text: "Great experience overall. The consultation was helpful and the result was lovely.",
    },
  ],
};
