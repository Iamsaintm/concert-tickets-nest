import { IsString, IsNotEmpty, IsNumber, Min, Max } from 'class-validator';

export class CreateConcertDto {
  @IsString()
  @IsNotEmpty({ message: 'Concert name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  description: string;

  @IsNumber({}, { message: 'Total seats must be a number' })
  @Min(1, { message: 'Total seats must be at least 1' })
  @Max(100000, { message: 'Total seats cannot exceed 100,000' })
  totalSeats: number;
}
