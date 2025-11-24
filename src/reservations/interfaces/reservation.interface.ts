export interface Reservation {
  id: string;
  concertId: string;
  username: string;
  action: 'reserve' | 'cancel';
  createdAt: Date;
}
