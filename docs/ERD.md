# Database ERD

The database has three tables of its own: `bookings`, `working_hours` and `time_off`.
Two more entities appear in the diagram but are not tables of this project:

- **AUTH_USERS** is Supabase's built-in `auth.users` table, filled by Google sign-in.
- **PROFESSIONAL** is the staff list kept in code (`isla`, `sarah`, `olivia`), not in the database.

Dashed lines are logical links: `user_id` and `professional_id` hold the ids, but there is no foreign-key constraint, because staff live in code and users live in Supabase's separate `auth` schema.

![Database ERD](ERD.png)

<details><summary>Mermaid source</summary>

```mermaid
erDiagram
  AUTH_USERS ||..o{ BOOKINGS : makes
  PROFESSIONAL ||..o{ BOOKINGS : serves
  PROFESSIONAL ||..o{ WORKING_HOURS : works
  PROFESSIONAL ||..o{ TIME_OFF : takes
  AUTH_USERS {
    uuid id PK
    text email
    text full_name
  }
  PROFESSIONAL {
    text id PK
    text name
    text role
  }
  BOOKINGS {
    uuid id PK
    text professional_id FK
    uuid user_id FK
    text customer_name
    text customer_email
    text_array services
    int total_time
    int total_price
    text notes
    timestamptz start_at
    timestamptz end_at
    timestamptz created_at
  }
  WORKING_HOURS {
    uuid id PK
    text professional_id FK
    smallint day_of_week
    int start_min
    int end_min
  }
  TIME_OFF {
    uuid id PK
    text professional_id FK
    timestamptz start_at
    timestamptz end_at
    enum type
  }
```

</details>

## Relationships

- One user makes many bookings.
- One professional serves many bookings.
- One professional has many working-hours rows (several per day allows split shifts).
- One professional has many time-off periods.

## Rules the database enforces

- `bookings_no_overlap` (EXCLUDE, needs `btree_gist`): a professional can never have two bookings that overlap in time.
- `end_at > start_at` on `bookings` and `time_off`.
- `day_of_week` between 0 (Monday) and 6 (Sunday).
- `start_min` / `end_min` within 0–1440 minutes from midnight, and `end_min > start_min`.
- `time_off.type` is an enum: vacation, leave, sick, other, blocked, absent.
- Row Level Security is on for all three tables with no policies, so Supabase's public REST API cannot read them; the NestJS API connects as the database owner.

## Indexes

- `bookings (professional_id, start_at)` and `bookings (user_id)`
- `working_hours (professional_id, day_of_week)`
- `time_off (professional_id, start_at)`

Schema source: `backend/src/database/schema/` and `backend/drizzle/`.
