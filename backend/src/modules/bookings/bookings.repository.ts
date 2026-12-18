import { Inject, Injectable } from '@nestjs/common';
import { and, eq } from 'drizzle-orm';
import { DRIZZLE } from '../../database/database.constants';
import type { Database } from '../../database/database.types';
import { Booking, bookings, NewBooking } from '../../database/schema';

@Injectable()
export class BookingsRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /** Throws a Postgres 23P01 error if the slot overlaps another booking (exclusion constraint). */
  async create(values: NewBooking): Promise<Booking> {
    const [created] = await this.db.insert(bookings).values(values).returning();
    return created;
  }

  /** A booking only if it belongs to the given user. */
  async findByIdForUser(id: string, userId: string): Promise<Booking | undefined> {
    const [booking] = await this.db
      .select()
      .from(bookings)
      .where(and(eq(bookings.id, id), eq(bookings.userId, userId)))
      .limit(1);
    return booking;
  }
}
