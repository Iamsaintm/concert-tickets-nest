import { Injectable, BadRequestException } from '@nestjs/common';
import { Reservation } from './interfaces/reservation.interface';
import { History } from './interfaces/history.interface';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { ConcertsService } from '../concerts/concerts.service';
import {
  RESERVATION_ACTIONS,
  HISTORY_ACTIONS,
  ERROR_MESSAGES,
} from '../shared/constants';

@Injectable()
export class ReservationsService {
  private reservations: Reservation[] = [];
  private history: History[] = [];

  constructor(private readonly concertsService: ConcertsService) {}

  create(createReservationDto: CreateReservationDto): Reservation {
    const concert = this.concertsService.findOne(
      createReservationDto.concertId,
    );

    if (createReservationDto.action === RESERVATION_ACTIONS.RESERVE) {
      const existingReservation = this.reservations.find(
        (r) =>
          r.concertId === createReservationDto.concertId &&
          r.username === createReservationDto.username &&
          r.action === RESERVATION_ACTIONS.RESERVE,
      );

      if (existingReservation) {
        throw new BadRequestException(
          ERROR_MESSAGES.RESERVATION.ALREADY_RESERVED,
        );
      }
    }

    if (createReservationDto.action === RESERVATION_ACTIONS.CANCEL) {
      const existingReservationIndex = this.reservations.findIndex(
        (r) =>
          r.concertId === createReservationDto.concertId &&
          r.username === createReservationDto.username &&
          r.action === RESERVATION_ACTIONS.RESERVE,
      );

      if (existingReservationIndex === -1) {
        throw new BadRequestException(
          ERROR_MESSAGES.RESERVATION.NOT_FOUND_TO_CANCEL,
        );
      }

      this.reservations.splice(existingReservationIndex, 1);
    }

    const newReservation: Reservation = {
      id: Date.now().toString(),
      concertId: createReservationDto.concertId,
      username: createReservationDto.username,
      action: createReservationDto.action,
      createdAt: new Date(),
    };

    this.reservations.push(newReservation);

    this.addToHistory(
      concert.name,
      createReservationDto.username,
      createReservationDto.action,
    );

    return newReservation;
  }

  private addToHistory(
    concertName: string,
    username: string,
    action: 'reserve' | 'cancel',
  ) {
    const historyEntry: History = {
      id: Date.now().toString(),
      datetime: new Date(),
      username: username,
      concertName: concertName,
      action:
        action === RESERVATION_ACTIONS.RESERVE
          ? HISTORY_ACTIONS.RESERVE
          : HISTORY_ACTIONS.CANCEL,
    };

    this.history.push(historyEntry);
  }

  getHistory(): History[] {
    return this.history.sort(
      (a, b) => b.datetime.getTime() - a.datetime.getTime(),
    );
  }

  getUserReservations(username: string): Reservation[] {
    return this.reservations.filter(
      (r) =>
        r.username === username && r.action === RESERVATION_ACTIONS.RESERVE,
    );
  }

  getReservationsByConcert(concertId: string): Reservation[] {
    return this.reservations.filter((r) => r.concertId === concertId);
  }

  getAllReservations(): Reservation[] {
    return this.reservations;
  }
}
