import { Test, TestingModule } from '@nestjs/testing';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';
import { ConcertsService } from '../concerts/concerts.service';
import { ReservationsService } from '../reservations/reservations.service';

describe('StatsController', () => {
  let controller: StatsController;
  let service: StatsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatsController],
      providers: [StatsService, ConcertsService, ReservationsService],
    }).compile();

    controller = module.get<StatsController>(StatsController);
    service = module.get<StatsService>(StatsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have statsService injected', () => {
    expect(service).toBeDefined();
    expect(controller).toBeInstanceOf(StatsController);
  });

  it('should create controller with service injection', () => {
    const testConcertsService = new ConcertsService();
    const testReservationsService = new ReservationsService(
      testConcertsService,
    );
    const testStatsService = new StatsService(
      testConcertsService,
      testReservationsService,
    );
    const testController = new StatsController(testStatsService);
    expect(testController).toBeDefined();
    expect(testController.getStats()).toBeDefined();
  });

  describe('getStats', () => {
    it('should return stats', () => {
      const result = controller.getStats();

      expect(result).toBeDefined();
      expect(result).toHaveProperty('totalSeats');
      expect(result).toHaveProperty('reserve');
      expect(result).toHaveProperty('cancel');
    });

    it('should call service.getStats', () => {
      const getStatsSpy = jest.spyOn(service, 'getStats');
      controller.getStats();
      expect(getStatsSpy).toHaveBeenCalled();
    });
  });
});
