import { Injectable, NotFoundException } from '@nestjs/common';
import { Concert } from './interfaces/concert.interface';
import { CreateConcertDto } from './dto/create-concert.dto';
import { ERROR_MESSAGES } from '../shared/constants';

@Injectable()
export class ConcertsService {
  private concerts: Concert[] = [];

  // Seed initial data
  constructor() {
    this.seedData();
  }

  private seedData() {
    this.concerts.push({
      id: '1',
      name: 'Concert Name 1',
      description:
        'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a. Proin dolor morbi id ornare aenean non. Fusce dignissim turpis sed non est orci sed in. Blandit ut purus nunc sed donec commodo morbi diam scelerisque.',
      totalSeats: 500,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    this.concerts.push({
      id: '2',
      name: 'Concert Name 2',
      description:
        'Lorem ipsum dolor sit amet consectetur. Elit purus nam gravida porttitor nibh urna sit ornare a.',
      totalSeats: 200,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  findAll(): Concert[] {
    return this.concerts;
  }

  findOne(id: string): Concert {
    const concert = this.concerts.find((c) => c.id === id);
    if (!concert) {
      throw new NotFoundException(ERROR_MESSAGES.CONCERT.NOT_FOUND(id));
    }
    return concert;
  }

  create(createConcertDto: CreateConcertDto): Concert {
    const newConcert: Concert = {
      id: Date.now().toString(),
      name: createConcertDto.name,
      description: createConcertDto.description,
      totalSeats: createConcertDto.totalSeats,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.concerts.push(newConcert);
    return newConcert;
  }

  remove(id: string): void {
    const index = this.concerts.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(ERROR_MESSAGES.CONCERT.NOT_FOUND(id));
    }
    this.concerts.splice(index, 1);
  }
}
