-- Rules the database enforces on its own, so bad data can never get in
-- even if two requests arrive at the same moment.

-- Needed so an EXCLUDE constraint can mix "=" on text with "&&" on time ranges.
CREATE EXTENSION IF NOT EXISTS btree_gist;
--> statement-breakpoint

-- A professional can never have two bookings that overlap in time.
ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_no_overlap"
  EXCLUDE USING gist ("professional_id" WITH =, tstzrange("start_at", "end_at", '[)') WITH &&);
--> statement-breakpoint

ALTER TABLE "bookings" ADD CONSTRAINT "bookings_valid_range" CHECK ("end_at" > "start_at");
--> statement-breakpoint
ALTER TABLE "time_off" ADD CONSTRAINT "time_off_valid_range" CHECK ("end_at" > "start_at");
--> statement-breakpoint
ALTER TABLE "working_hours" ADD CONSTRAINT "working_hours_valid_day" CHECK ("day_of_week" BETWEEN 0 AND 6);
--> statement-breakpoint
ALTER TABLE "working_hours" ADD CONSTRAINT "working_hours_valid_minutes"
  CHECK ("start_min" >= 0 AND "end_min" <= 1440 AND "end_min" > "start_min");
--> statement-breakpoint

-- Supabase exposes the public schema through its REST API using the anon key
-- that the website ships to browsers. Turning RLS on with no policies blocks that
-- route entirely; the NestJS API connects as the database owner and is unaffected.
ALTER TABLE "bookings" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE "working_hours" ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE "time_off" ENABLE ROW LEVEL SECURITY;
