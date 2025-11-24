import { Module } from '@nestjs/common';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';
import { ConcertsModule } from '../concerts/concerts.module';
import { ReservationsModule } from '../reservations/reservations.module';

@Module({
  imports: [ConcertsModule, ReservationsModule],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}
