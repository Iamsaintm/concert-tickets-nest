export interface History {
  id: string;
  datetime: Date;
  username: string;
  concertName: string;
  action: 'Reserve' | 'Cancel';
}
