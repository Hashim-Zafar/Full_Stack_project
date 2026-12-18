import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsISO8601,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { MAX_BOOKING_MINUTES } from '../../../config/shop.config';
import { PROFESSIONAL_ID_PATTERN, SERVICE_ID_PATTERN } from '../../../common/validation/patterns';

/** POST /bookings body. Customer name and email come from the signed-in Google account. */
export class CreateBookingDto {
  /** A staff id, or "any" to let the salon assign a free professional. */
  @Matches(PROFESSIONAL_ID_PATTERN, { message: 'professionalId is invalid' })
  professionalId: string;

  /** Appointment start, ISO 8601 with offset (e.g. 2026-12-05T06:30:00.000Z). */
  @IsISO8601({ strict: true })
  startAt: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(20)
  @Matches(SERVICE_ID_PATTERN, { each: true, message: 'service id is invalid' })
  services: string[];

  /** Total duration of all services, in minutes. */
  @IsInt()
  @Min(1)
  @Max(MAX_BOOKING_MINUTES)
  totalTime: number;

  /** Total price in PKR. */
  @IsInt()
  @Min(0)
  @Max(10_000_000)
  totalPrice: number;

  @IsOptional()
  @IsString()
  @MaxLength(600)
  notes?: string;
}
