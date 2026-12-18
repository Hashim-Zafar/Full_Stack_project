# Nailora — salon booking system

Full Stack Web Development final-semester project by Hashim Zafar, Bilal Nasir and Ahmed Shahab.

Customers pick services, choose a professional (or "any"), pick a free time slot and confirm the booking after signing in with Google. Times are in Pakistan time (Asia/Karachi) and prices in PKR.

## Structure

- `backend/` — NestJS + TypeScript API, Drizzle ORM, Supabase Postgres, Supabase Auth token check
- `frontend/` — Next.js (JavaScript/JSX), CSS Modules with design tokens, Zustand, Supabase Auth with Google
- `docs/ERD.png` — database ERD (notes in `docs/ERD.md`)

## Run locally

Open two terminals.

**Backend**

```
cd backend
npm install
cp .env.example .env      # fill in your Supabase values
npm run db:migrate        # first time only
npm run start:dev         # http://localhost:4000/api
```

**Frontend**

```
cd frontend
npm install
cp .env.example .env.local   # fill in your Supabase values
npm run dev                  # http://localhost:3000
```

More detail is in `backend/README.md` and `frontend/README.md`. Never commit `.env` or `.env.local`.
