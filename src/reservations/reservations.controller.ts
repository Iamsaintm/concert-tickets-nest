import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import type { CreateReservationDto } from './dto/create-reservation.dto';
import type { Reservation } from './interfaces/reservation.interface';
import type { History } from './interfaces/history.interface';

@Controller('api')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Post('reservations')
  create(@Body() createReservationDto: CreateReservationDto): Reservation {
    return this.reservationsService.create(createReservationDto);
  }

  @Get('history')
  getHistory(): History[] {
    return this.reservationsService.getHistory();
  }

  @Get('reservations/user/:username')
  getUserReservations(@Param('username') username: string): Reservation[] {
    return this.reservationsService.getUserReservations(username);
  }
}
