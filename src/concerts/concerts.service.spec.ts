import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ConcertsService } from './concerts.service';
import { CreateConcertDto } from './dto/create-concert.dto';
import { ERROR_MESSAGES } from '../shared/constants';

describe('ConcertsService', () => {
  let service: ConcertsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConcertsService],
    }).compile();

    service = module.get<ConcertsService>(ConcertsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create service instance', () => {
    const testService = new ConcertsService();
    expect(testService).toBeDefined();
    expect(testService).toBeInstanceOf(ConcertsService);
  });

  describe('findAll', () => {
    it('should return an array of concerts', () => {
      const result = service.findAll();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    it('should return concerts with all required properties', () => {
      const result = service.findAll();
      result.forEach((concert) => {
        expect(concert).toHaveProperty('id');
        expect(concert).toHaveProperty('name');
        expect(concert).toHaveProperty('description');
        expect(concert).toHaveProperty('totalSeats');
        expect(concert).toHaveProperty('createdAt');
        expect(concert).toHaveProperty('updatedAt');
      });
    });
  });

  describe('findOne', () => {
    it('should return a concert when valid id is provided', () => {
      const concerts = service.findAll();
      const firstConcert = concerts[0];
      const result = service.findOne(firstConcert.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(firstConcert.id);
      expect(result.name).toBe(firstConcert.name);
    });

    it('should throw NotFoundException when invalid id is provided', () => {
      const invalidId = '999';
      expect(() => service.findOne(invalidId)).toThrow(NotFoundException);
      expect(() => service.findOne(invalidId)).toThrow(
        ERROR_MESSAGES.CONCERT.NOT_FOUND(invalidId),
      );
    });
  });

  describe('create', () => {
    it('should create a new concert', () => {
      const createConcertDto: CreateConcertDto = {
        name: 'Test Concert',
        description: 'Test Description',
        totalSeats: 100,
      };

      const initialCount = service.findAll().length;
      const result = service.create(createConcertDto);
      const finalCount = service.findAll().length;

      expect(result).toBeDefined();
      expect(result.name).toBe(createConcertDto.name);
      expect(result.description).toBe(createConcertDto.description);
      expect(result.totalSeats).toBe(createConcertDto.totalSeats);
      expect(result.id).toBeDefined();
      expect(result.createdAt).toBeInstanceOf(Date);
      expect(result.updatedAt).toBeInstanceOf(Date);
      expect(finalCount).toBe(initialCount + 1);
    });

    it('should generate id for each concert', () => {
      const createConcertDto: CreateConcertDto = {
        name: 'Test Concert',
        description: 'Test Description',
        totalSeats: 100,
      };

      const result = service.create(createConcertDto);

      expect(result.id).toBeDefined();
      expect(typeof result.id).toBe('string');
      expect(result.id.length).toBeGreaterThan(0);
    });
  });

  describe('remove', () => {
    it('should remove a concert when valid id is provided', () => {
      const concerts = service.findAll();
      const concertToRemove = concerts[0];
      const initialCount = concerts.length;

      service.remove(concertToRemove.id);
      const finalCount = service.findAll().length;

      expect(finalCount).toBe(initialCount - 1);
      expect(() => service.findOne(concertToRemove.id)).toThrow(
        NotFoundException,
      );
    });

    it('should throw NotFoundException when removing non-existent concert', () => {
      const invalidId = '999';
      expect(() => service.remove(invalidId)).toThrow(NotFoundException);
      expect(() => service.remove(invalidId)).toThrow(
        ERROR_MESSAGES.CONCERT.NOT_FOUND(invalidId),
      );
    });

    it('should remove the last concert correctly', () => {
      const concerts = service.findAll();
      if (concerts.length > 0) {
        const lastConcert = concerts[concerts.length - 1];
        const initialCount = concerts.length;
        service.remove(lastConcert.id);
        const finalCount = service.findAll().length;
        expect(finalCount).toBe(initialCount - 1);
      }
    });
  });
});
