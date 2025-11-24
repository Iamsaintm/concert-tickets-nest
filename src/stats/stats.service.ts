import { Injectable } from '@nestjs/common';
import { StatsDto } from './dto/stats.dto';
import { ConcertsService } from '../concerts/concerts.service';
import { ReservationsService } from '../reservations/reservations.service';
import { RESERVATION_ACTIONS } from '../shared/constants';

@Injectable()
export class StatsService {
  constructor(
    private readonly concertsService: ConcertsService,
    private readonly reservationsService: ReservationsService,
  ) {}

  getStats(): StatsDto {
    const concerts = this.concertsService.findAll();
    const reservations = this.reservationsService.getAllReservations();

    const totalSeats = concerts.reduce(
      (sum, concert) => sum + concert.totalSeats,
      0,
    );
    const reserve = reservations.filter(
      (r) => r.action === RESERVATION_ACTIONS.RESERVE,
    ).length;
    const cancel = reservations.filter(
      (r) => r.action === RESERVATION_ACTIONS.CANCEL,
    ).length;

    return {
      totalSeats,
      reserve,
      cancel,
    };
  }
}
