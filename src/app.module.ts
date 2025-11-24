import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConcertsModule } from './concerts/concerts.module';
import { ReservationsModule } from './reservations/reservations.module';
import { StatsModule } from './stats/stats.module';

@Module({
  imports: [ConcertsModule, ReservationsModule, StatsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
