# Nailora — Website (Next.js, JavaScript)

The salon's public website and booking flow: landing page → services → professional → time & date →
confirm (Google sign-in) → booking confirmation. Talks to the NestJS API for slots and bookings.

- Next.js 16 App Router, **JavaScript / JSX only** (no TypeScript)
- Server Components by default; `"use client"` only where there is state, effects or browser APIs
- Styling: **CSS Modules** next to each component + one design-token file — no Tailwind
- Auth: **Google via Supabase Auth**
- State: Zustand (the cart)

## Folder structure

```
src/
  app/                         routes (pages are thin; they compose components)
    page.jsx                   landing page
    bookings/                  layout + 4 steps: page, sales-person, time-date, confirm
    auth/callback/route.js     exchanges Google's code for a session cookie
    auth/complete/             finishes a booking started before sign-in
    booking-confirmed/[id]/    confirmation page (Server Component, reads the booking)
  components/
    ui/                        Button, IconButton, ArrowLink, Modal, SectionHeading, Skeleton…
    landing/                   one folder per landing section
    booking/                   flow, services, staff, time, confirm, cart, summary, feedback, confirmed
    auth/                      sign-in modal, pending-booking completion
    motion/                    Reveal and Parallax wrappers (GSAP)
  config/                      shop details, booking steps, routes, env
  content/                     static catalogue: services + prices, staff, landing copy
  helpers/                     pure functions shared across files (format, datetime, cart, dom, steps)
  hooks/                       shared React hooks
  lib/                         API client, Supabase clients, auth, fonts, GSAP
  store/                       Zustand stores
  styles/
    tokens.css                 colours, font sizes, radius, spacing, shadows, z-index, motion
    base.css                   reset, element typography, .container / .display helpers
  proxy.js                     keeps the Supabase session fresh (Next 16 "proxy", formerly middleware)
```

**Changing the look:** edit `src/styles/tokens.css`. **Changing prices, services or staff:** `src/content/`.
**Changing address, phone, hours:** `src/config/shop.js`.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the Supabase URL + anon key, the API URL and the site URL.
3. In Supabase → **Authentication → Providers → Google**: enable it and paste the Google OAuth client ID and secret.
   In Google Cloud Console, add `https://<project-ref>.supabase.co/auth/v1/callback` as an authorised redirect URI.
4. In Supabase → **Authentication → URL Configuration**: set the Site URL and add
   `http://localhost:3000/auth/callback` and `https://<your-domain>/auth/callback` to the redirect URLs.
5. Run the API (see the backend README), then `npm run dev` and open http://localhost:3000.

## Scripts

`npm run dev` · `npm run build` · `npm start` · `npm run lint` · `npm run format`
