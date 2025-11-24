import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ConcertsService } from './concerts.service';
import type { CreateConcertDto } from './dto/create-concert.dto';
import type { Concert } from './interfaces/concert.interface';

@Controller('api/concerts')
export class ConcertsController {
  constructor(private readonly concertsService: ConcertsService) {}

  @Get()
  findAll(): Concert[] {
    return this.concertsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Concert {
    return this.concertsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createConcertDto: CreateConcertDto): Concert {
    return this.concertsService.create(createConcertDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    return this.concertsService.remove(id);
  }
}
