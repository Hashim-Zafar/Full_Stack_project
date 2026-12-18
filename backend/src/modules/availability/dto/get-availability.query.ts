import { Type } from 'class-transformer';
import { IsInt, Matches, Max, Min } from 'class-validator';
import { MAX_BOOKING_MINUTES } from '../../../config/shop.config';
import { DATE_KEY_PATTERN, PROFESSIONAL_ID_PATTERN } from '../../../common/validation/patterns';

/** GET /availability?professionalId=isla&date=2026-12-05&duration=60 */
export class GetAvailabilityQuery {
  @Matches(PROFESSIONAL_ID_PATTERN, { message: 'professionalId is invalid' })
  professionalId: string;

  @Matches(DATE_KEY_PATTERN, { message: 'date must be YYYY-MM-DD' })
  date: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_BOOKING_MINUTES)
  duration: number;
}
