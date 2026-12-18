CREATE TYPE "public"."time_off_type" AS ENUM('vacation', 'leave', 'sick', 'other', 'blocked', 'absent');--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"professional_id" text NOT NULL,
	"user_id" uuid NOT NULL,
	"customer_name" text NOT NULL,
	"customer_email" text NOT NULL,
	"services" text[] NOT NULL,
	"total_time" integer NOT NULL,
	"total_price" integer NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"start_at" timestamp with time zone NOT NULL,
	"end_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "working_hours" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"professional_id" text NOT NULL,
	"day_of_week" smallint NOT NULL,
	"start_min" integer NOT NULL,
	"end_min" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "time_off" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"professional_id" text NOT NULL,
	"start_at" timestamp with time zone NOT NULL,
	"end_at" timestamp with time zone NOT NULL,
	"type" time_off_type DEFAULT 'other' NOT NULL
);
--> statement-breakpoint
CREATE INDEX "bookings_professional_start_idx" ON "bookings" USING btree ("professional_id","start_at");--> statement-breakpoint
CREATE INDEX "bookings_user_idx" ON "bookings" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "working_hours_professional_day_idx" ON "working_hours" USING btree ("professional_id","day_of_week");--> statement-breakpoint
CREATE INDEX "time_off_professional_start_idx" ON "time_off" USING btree ("professional_id","start_at");