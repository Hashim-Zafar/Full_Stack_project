import { index, integer, pgTable, smallint, text, uuid } from 'drizzle-orm/pg-core';

/**
 * Weekly working hours per professional.
 * day_of_week: 0 = Monday … 6 = Sunday. start_min / end_min: minutes from local midnight.
 * A professional can have several rows per day (e.g. split shifts).
 */
export const workingHours = pgTable(
  'working_hours',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    professionalId: text('professional_id').notNull(),
    dayOfWeek: smallint('day_of_week').notNull(),
    startMin: integer('start_min').notNull(),
    endMin: integer('end_min').notNull(),
  },
  (table) => [index('working_hours_professional_day_idx').on(table.professionalId, table.dayOfWeek)],
);

export type WorkingHours = typeof workingHours.$inferSelect;
