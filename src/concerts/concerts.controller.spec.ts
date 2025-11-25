import { Test, TestingModule } from '@nestjs/testing';
import { ConcertsController } from './concerts.controller';
import { ConcertsService } from './concerts.service';
import { CreateConcertDto } from './dto/create-concert.dto';
import { NotFoundException } from '@nestjs/common';

describe('ConcertsController', () => {
  let controller: ConcertsController;
  let service: ConcertsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConcertsController],
      providers: [ConcertsService],
    }).compile();

    controller = module.get<ConcertsController>(ConcertsController);
    service = module.get<ConcertsService>(ConcertsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have concertsService injected', () => {
    expect(service).toBeDefined();
    expect(controller).toBeInstanceOf(ConcertsController);
  });

  it('should create controller with service injection', () => {
    const testService = new ConcertsService();
    const testController = new ConcertsController(testService);
    expect(testController).toBeDefined();
    expect(Array.isArray(testController.findAll())).toBe(true);
  });

  describe('findAll', () => {
    it('should return an array of concerts', () => {
      const result = controller.findAll();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should call service.findAll', () => {
      const findAllSpy = jest.spyOn(service, 'findAll');
      controller.findAll();
      expect(findAllSpy).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a concert when valid id is provided', () => {
      const concerts = service.findAll();
      const concert = concerts[0];
      const result = controller.findOne(concert.id);

      expect(result).toBeDefined();
      expect(result.id).toBe(concert.id);
    });

    it('should throw NotFoundException when invalid id is provided', () => {
      const invalidId = '999';
      expect(() => controller.findOne(invalidId)).toThrow(NotFoundException);
    });

    it('should call service.findOne with correct id', () => {
      const findOneSpy = jest.spyOn(service, 'findOne');
      const id = '1';
      controller.findOne(id);
      expect(findOneSpy).toHaveBeenCalledWith(id);
    });
  });

  describe('create', () => {
    it('should create a new concert', () => {
      const createConcertDto: CreateConcertDto = {
        name: 'Test Concert',
        description: 'Test Description',
        totalSeats: 100,
      };

      const result = controller.create(createConcertDto);

      expect(result).toBeDefined();
      expect(result.name).toBe(createConcertDto.name);
      expect(result.description).toBe(createConcertDto.description);
      expect(result.totalSeats).toBe(createConcertDto.totalSeats);
    });

    it('should call service.create with correct dto', () => {
      const createSpy = jest.spyOn(service, 'create');
      const createConcertDto: CreateConcertDto = {
        name: 'Test Concert',
        description: 'Test Description',
        totalSeats: 100,
      };

      controller.create(createConcertDto);
      expect(createSpy).toHaveBeenCalledWith(createConcertDto);
    });
  });

  describe('remove', () => {
    it('should remove a concert when valid id is provided', () => {
      const concerts = service.findAll();
      const concert = concerts[0];

      expect(() => controller.remove(concert.id)).not.toThrow();
      expect(() => service.findOne(concert.id)).toThrow(NotFoundException);
    });

    it('should throw NotFoundException when invalid id is provided', () => {
      const invalidId = '999';
      expect(() => controller.remove(invalidId)).toThrow(NotFoundException);
    });

    it('should call service.remove with correct id', () => {
      const removeSpy = jest.spyOn(service, 'remove');
      const concerts = service.findAll();
      const concert = concerts[0];

      controller.remove(concert.id);
      expect(removeSpy).toHaveBeenCalledWith(concert.id);
    });
  });
});
