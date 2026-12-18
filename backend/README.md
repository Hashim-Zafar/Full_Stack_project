# Nailora — Booking API (NestJS)

REST API for the Nailora salon website: free time slots, bookings and Google sign-in verification.
Database: Supabase Postgres via **Drizzle ORM**. Timezone: **Asia/Karachi**. Prices: **PKR**.

## Endpoints

All routes are prefixed with `/api`.

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| GET | `/health` | – | Uptime check |
| GET | `/availability?professionalId=isla&date=2026-12-07&duration=60` | – | Free slots, grouped Morning / Noon / Evening. `professionalId=any` merges all staff |
| POST | `/bookings` | Bearer token | Creates a booking for the signed-in customer |
| GET | `/bookings/:id` | Bearer token | One of the customer's own bookings (used by the confirmation page) |

The bearer token is the Supabase access token the website gets after Google sign-in.

### Booking rules

- A booking is accepted only if its start time is one of the slots `/availability` returns
  (working hours − existing bookings − time off − times already past today, on a 10-minute grid).
- **Any professional**: a random professional who is free at that time is assigned.
- **No double bookings**: besides the check above, Postgres enforces it with an exclusion constraint,
  so two customers clicking the same slot at the same moment cannot both get it (the second gets HTTP 409).
- Bookings can be made up to 40 days ahead.

## Folder structure

```
src/
  main.ts                      bootstrap: CORS, helmet, validation, error filter
  app.module.ts                wires modules, rate limiting, request logging
  config/
    env.validation.ts          required env vars (validated at boot)
    shop.config.ts             timezone, slot step, day windows, booking horizon
  database/
    database.module.ts         Drizzle client (global)
    schema/                    bookings, working_hours, time_off tables
    database.errors.ts         Postgres error helpers
  common/
    guards/                    SupabaseAuthGuard
    decorators/                @CurrentUser()
    filters/                   uniform { statusCode, message } errors
    middleware/                request logger
    utils/time/                date, interval and slot helpers (shared)
    validation/                shared regex rules for DTOs
  modules/
    auth/                      verifies Supabase access tokens
    schedule/                  read-only queries: shifts and busy periods
    availability/              slot calculation (single source of truth)
    bookings/                  create / read bookings
    health/
drizzle/
  0000_init.sql                tables + indexes (generated)
  0001_booking_rules.sql       no-overlap constraint, checks, row level security
  seed/working-hours.example.sql
```

## Setup

1. **Install**: `npm install`
2. **Environment**: copy `.env.example` to `.env` and fill in the Supabase values
   (Project Settings → Database for the connection strings, Project Settings → API for URL and anon key).
3. **Create the tables**: `npm run db:migrate`
4. **Working hours**: edit `drizzle/seed/working-hours.example.sql` to the real rota and run it once in the
   Supabase SQL editor. Without working hours no slots are offered. Staff ids must match the website's
   `src/content/staff.js` (`isla`, `sarah`, `olivia`).
5. **Run**: `npm run start:dev` (development) or `npm run build && npm run start:prod`.

Time off (holidays, sick days, blocked hours) is added as rows in the `time_off` table from the Supabase dashboard.

## Scripts

| Script | |
| --- | --- |
| `npm run start:dev` | Run with reload |
| `npm run build` / `start:prod` | Production build / run |
| `npm run lint` / `format` | ESLint / Prettier |
| `npm run db:generate` | New migration after editing `src/database/schema` |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Browse the database |
