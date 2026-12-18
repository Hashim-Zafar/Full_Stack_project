import { Controller, Get, Query } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import type { DayAvailability } from './availability.types';
import { GetAvailabilityQuery } from './dto/get-availability.query';

@Controller('availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}

  /** Public: free time slots for a professional (or "any") on a day. */
  @Get()
  getAvailability(@Query() query: GetAvailabilityQuery): Promise<DayAvailability> {
    return this.availabilityService.getDayAvailability(query.professionalId, query.date, query.duration);
  }
}
