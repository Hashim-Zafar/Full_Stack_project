import { BadgeCheck, Crown, Heart, Sparkles, Star, Wand2 } from "lucide-react";

/** Section anchors on the landing page (navbar + footer menu). */
export const LANDING_NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export const SOCIAL_LINKS = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
];

export const SHOP_STATS = [
  { icon: Star, value: "4.98", label: "Average Rating" },
  { icon: BadgeCheck, value: "12+", label: "Years of Expertise" },
  { icon: Crown, value: "98%", label: "Rebook Rate" },
];

export const FOUNDER_QUOTE = {
  quote: "Nailora is where calm meets style. Clean sets, custom art, zero drama. Just good nails, done right",
  name: "Lina Markovic",
  role: "Founder of Nailora",
  img: "/images/artist_1.avif",
};

export const PROMO_FEATURES = [
  { icon: Sparkles, title: "Curated", subtitle: "Selected to match you" },
  { icon: Wand2, title: "Polished", subtitle: "Flawless finish, always" },
  { icon: Heart, title: "Trusted", subtitle: "Loved by loyal clients" },
];

export const TESTIMONIALS = [
  {
    id: "jasmine",
    name: "Jasmine L.",
    img: "/images/testimonial-1.avif",
    review: "It’s rare to find a salon that feels this calm – and leaves your nails looking this good.",
  },
  {
    id: "taylor",
    name: "Taylor M.",
    img: "/images/testimonial-2.avif",
    review:
      "From natural sets to bold, custom nail art, they just get it. Nailora makes me feel seen, styled, and completely at ease.",
  },
  {
    id: "maya",
    name: "Maya S.",
    img: "/images/testimonial-3.avif",
    review:
      "My gel pedicure lasted really beautifully. The quiet, calming space made it feel like more than just a service, truly.",
  },
  {
    id: "rachel",
    name: "Rachel T.",
    img: "/images/testimonial-4.avif",
    review: "Brought an idea, left with something even better. The detail and care are perfect.",
  },
];

export const FAQS = [
  {
    question: "How do I book an appointment?",
    answer: "Use the Book Now button and pick a service, date, and time. You’ll get a confirmation instantly.",
  },
  {
    question: "Do you accept walk-ins?",
    answer: "Walk-ins depend on availability. Booking ahead is recommended to secure your slot.",
  },
  {
    question: "What kind of products do you use?",
    answer: "We use professional-grade, skin-safe products and can accommodate sensitivities on request.",
  },
  {
    question: "What’s the service duration?",
    answer: "Service time depends on the treatment. Each service shows an estimated duration before booking.",
  },
  {
    question: "Can I bring my own nail design?",
    answer: "Absolutely. Bring references and we’ll adapt it to your nail shape and style.",
  },
];
