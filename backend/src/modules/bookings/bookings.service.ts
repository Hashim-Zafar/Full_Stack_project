import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import type { AuthUser } from '../../common/interfaces/auth-user.interface';
import { shuffle } from '../../common/utils/random.util';
import { instantToMinuteOfDay, shopDayOf } from '../../common/utils/time/datetime.util';
import { ANY_PROFESSIONAL_ID, SHOP_TIMEZONE, SLOT_STEP_MINUTES } from '../../config/shop.config';
import { isExclusionViolation } from '../../database/database.errors';
import type { Booking } from '../../database/schema';
import { AvailabilityService } from '../availability/availability.service';
import { toBookingResponse, type BookingResponse } from './booking.mapper';
import { BookingsRepository } from './bookings.repository';
import { CreateBookingDto } from './dto/create-booking.dto';

const SLOT_TAKEN_MESSAGE = 'Sorry, that time was just taken. Please pick another slot.';

@Injectable()
export class BookingsService {
  constructor(
    private readonly bookingsRepository: BookingsRepository,
    private readonly availabilityService: AvailabilityService,
  ) {}

  /**
   * Books the slot if it is still free.
   * With "any professional", a random professional who is free at that time is assigned.
   */
  async create(dto: CreateBookingDto, user: AuthUser): Promise<BookingResponse> {
    const startAt = new Date(dto.startAt);
    const day = shopDayOf(startAt, SHOP_TIMEZONE);
    const startMinute = instantToMinuteOfDay(startAt, day);

    const isBookableTime =
      startMinute !== null &&
      startMinute % SLOT_STEP_MINUTES === 0 &&
      this.availabilityService.isWithinBookingHorizon(day);
    if (!isBookableTime) {
      throw new BadRequestException('That date or time cannot be booked.');
    }

    const candidates = await this.findFreeProfessionals(dto.professionalId, day, startMinute, dto.totalTime);
    if (candidates.length === 0) throw new ConflictException(SLOT_TAKEN_MESSAGE);

    const booking = await this.insertWithFirstAvailable(candidates, dto, user, startAt);
    return toBookingResponse(booking);
  }

  async findOneForUser(id: string, user: AuthUser): Promise<BookingResponse> {
    const booking = await this.bookingsRepository.findByIdForUser(id, user.id);
    if (!booking) throw new NotFoundException('Booking not found.');
    return toBookingResponse(booking);
  }

  /** Professionals whose availability includes this exact start time (random order for "any"). */
  private async findFreeProfessionals(
    professionalId: string,
    day: DateTime,
    startMinute: number,
    duration: number,
  ): Promise<string[]> {
    const availability = await this.availabilityService.getAvailabilityByProfessional(day, professionalId, duration);
    const free = availability.filter((entry) => entry.allStarts.has(startMinute)).map((entry) => entry.professionalId);

    return professionalId === ANY_PROFESSIONAL_ID ? shuffle(free) : free;
  }

  /**
   * Try each candidate in turn. The database exclusion constraint is the final
   * guard against two customers grabbing the same slot at the same moment.
   */
  private async insertWithFirstAvailable(
    candidates: string[],
    dto: CreateBookingDto,
    user: AuthUser,
    startAt: Date,
  ): Promise<Booking> {
    const endAt = DateTime.fromJSDate(startAt).plus({ minutes: dto.totalTime }).toJSDate();

    for (const professionalId of candidates) {
      try {
        return await this.bookingsRepository.create({
          professionalId,
          userId: user.id,
          customerName: user.name,
          customerEmail: user.email,
          services: dto.services,
          totalTime: dto.totalTime,
          totalPrice: dto.totalPrice,
          notes: dto.notes?.trim() ?? '',
          startAt,
          endAt,
        });
      } catch (error) {
        if (!isExclusionViolation(error)) throw error;
      }
    }

    throw new ConflictException(SLOT_TAKEN_MESSAGE);
  }
}
