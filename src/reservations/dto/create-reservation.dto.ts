export class CreateReservationDto {
  concertId: string;
  username: string;
  action: 'reserve' | 'cancel';
}
