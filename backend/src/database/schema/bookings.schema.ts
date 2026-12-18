import { index, integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

/**
 * One row per confirmed appointment.
 * Overlapping bookings for the same professional are blocked by a Postgres
 * exclusion constraint added in the migration (see drizzle/0001_*.sql).
 */
export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    professionalId: text('professional_id').notNull(),
    userId: uuid('user_id').notNull(),
    customerName: text('customer_name').notNull(),
    customerEmail: text('customer_email').notNull(),
    services: text('services').array().notNull(),
    totalTime: integer('total_time').notNull(),
    totalPrice: integer('total_price').notNull(),
    notes: text('notes').notNull().default(''),
    startAt: timestamp('start_at', { withTimezone: true }).notNull(),
    endAt: timestamp('end_at', { withTimezone: true }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('bookings_professional_start_idx').on(table.professionalId, table.startAt),
    index('bookings_user_idx').on(table.userId),
  ],
);

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
