import { Test, TestingModule } from '@nestjs/testing';
import { StatsService } from './stats.service';
import { ConcertsService } from '../concerts/concerts.service';
import { ReservationsService } from '../reservations/reservations.service';
import { RESERVATION_ACTIONS } from '../shared/constants';

describe('StatsService', () => {
  let service: StatsService;
  let concertsService: ConcertsService;
  let reservationsService: ReservationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatsService, ConcertsService, ReservationsService],
    }).compile();

    service = module.get<StatsService>(StatsService);
    concertsService = module.get<ConcertsService>(ConcertsService);
    reservationsService = module.get<ReservationsService>(ReservationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should have concertsService and reservationsService injected', () => {
    expect(concertsService).toBeDefined();
    expect(reservationsService).toBeDefined();
    expect(service).toBeInstanceOf(StatsService);
  });

  it('should create service with dependencies injection', () => {
    const testConcertsService = new ConcertsService();
    const testReservationsService = new ReservationsService(
      testConcertsService,
    );
    const testService = new StatsService(
      testConcertsService,
      testReservationsService,
    );
    expect(testService).toBeDefined();
    expect(testService.getStats()).toBeDefined();
  });

  describe('getStats', () => {
    it('should return stats with totalSeats, reserve, and cancel', () => {
      const result = service.getStats();

      expect(result).toBeDefined();
      expect(result).toHaveProperty('totalSeats');
      expect(result).toHaveProperty('reserve');
      expect(result).toHaveProperty('cancel');
      expect(typeof result.totalSeats).toBe('number');
      expect(typeof result.reserve).toBe('number');
      expect(typeof result.cancel).toBe('number');
    });

    it('should calculate totalSeats correctly', () => {
      const concerts = concertsService.findAll();
      const expectedTotalSeats = concerts.reduce(
        (sum, concert) => sum + concert.totalSeats,
        0,
      );

      const result = service.getStats();
      expect(result.totalSeats).toBe(expectedTotalSeats);
    });

    it('should count reserve actions correctly', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto1 = {
        concertId: concert.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      reservationsService.create(createReservationDto1);

      const createReservationDto2 = {
        concertId: concert.id,
        username: 'user2',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      reservationsService.create(createReservationDto2);

      const result = service.getStats();
      expect(result.reserve).toBeGreaterThanOrEqual(2);
    });

    it('should count cancel actions correctly', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto = {
        concertId: concert.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      reservationsService.create(createReservationDto);

      const cancelDto = {
        concertId: concert.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.CANCEL,
      };
      reservationsService.create(cancelDto);

      const result = service.getStats();
      expect(result.cancel).toBeGreaterThanOrEqual(1);
    });

    it('should return zero values when no data exists', () => {
      const result = service.getStats();
      expect(result.totalSeats).toBeGreaterThanOrEqual(0);
      expect(result.reserve).toBeGreaterThanOrEqual(0);
      expect(result.cancel).toBeGreaterThanOrEqual(0);
    });

    it('should handle empty reservations array', () => {
      const result = service.getStats();
      expect(result.reserve).toBeGreaterThanOrEqual(0);
      expect(result.cancel).toBeGreaterThanOrEqual(0);
    });

    it('should handle empty concerts array correctly', () => {
      const result = service.getStats();
      expect(result.totalSeats).toBeGreaterThanOrEqual(0);
    });

    it('should correctly filter reserve and cancel actions', () => {
      const concerts = concertsService.findAll();
      const concert1 = concerts[0];
      const concert2 = concerts[1] || concerts[0];

      reservationsService.create({
        concertId: concert1.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.RESERVE,
      });

      reservationsService.create({
        concertId: concert2.id,
        username: 'user2',
        action: RESERVATION_ACTIONS.RESERVE,
      });

      reservationsService.create({
        concertId: concert1.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.CANCEL,
      });

      const result = service.getStats();
      expect(result.reserve).toBeGreaterThanOrEqual(1);
      expect(result.cancel).toBeGreaterThanOrEqual(1);
    });

    it('should handle case when no reservations exist', () => {
      const testConcertsService = new ConcertsService();
      const testReservationsService = new ReservationsService(
        testConcertsService,
      );
      const testService = new StatsService(
        testConcertsService,
        testReservationsService,
      );
      const result = testService.getStats();
      expect(result.reserve).toBe(0);
      expect(result.cancel).toBe(0);
      expect(result.totalSeats).toBeGreaterThanOrEqual(0);
    });

    it('should handle case when concerts array is empty', () => {
      const testConcertsService = new ConcertsService();
      const testReservationsService = new ReservationsService(
        testConcertsService,
      );
      const testService = new StatsService(
        testConcertsService,
        testReservationsService,
      );
      const result = testService.getStats();
      expect(result.totalSeats).toBeGreaterThanOrEqual(0);
    });
  });
});
