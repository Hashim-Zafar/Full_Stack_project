import { index, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const timeOffType = pgEnum('time_off_type', ['vacation', 'leave', 'sick', 'other', 'blocked', 'absent']);

/** Periods when a professional cannot take bookings (holidays, sick days, blocked hours). */
export const timeOff = pgTable(
  'time_off',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    professionalId: text('professional_id').notNull(),
    startAt: timestamp('start_at', { withTimezone: true }).notNull(),
    endAt: timestamp('end_at', { withTimezone: true }).notNull(),
    type: timeOffType('type').notNull().default('other'),
  },
  (table) => [index('time_off_professional_start_idx').on(table.professionalId, table.startAt)],
);

export type TimeOff = typeof timeOff.$inferSelect;
