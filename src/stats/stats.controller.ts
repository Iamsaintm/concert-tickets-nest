import { Controller, Get } from '@nestjs/common';
import { StatsService } from './stats.service';
import type { StatsDto } from './dto/stats.dto';

@Controller('api/stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get()
  getStats(): StatsDto {
    return this.statsService.getStats();
  }
}
