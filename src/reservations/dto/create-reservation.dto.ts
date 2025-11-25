import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class CreateReservationDto {
  @IsString()
  @IsNotEmpty({ message: 'Concert ID is required' })
  concertId: string;

  @IsString()
  @IsNotEmpty({ message: 'Username is required' })
  username: string;

  @IsString()
  @IsIn(['reserve', 'cancel'], {
    message: 'Action must be either "reserve" or "cancel"',
  })
  action: 'reserve' | 'cancel';
}
