import { Test, TestingModule } from '@nestjs/testing';
import { ReservationsController } from './reservations.controller';
import { ReservationsService } from './reservations.service';
import { ConcertsService } from '../concerts/concerts.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { RESERVATION_ACTIONS } from '../shared/constants';

describe('ReservationsController', () => {
  let controller: ReservationsController;
  let service: ReservationsService;
  let concertsService: ConcertsService;
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      controllers: [ReservationsController],
      providers: [ReservationsService, ConcertsService],
    }).compile();

    controller = module.get<ReservationsController>(ReservationsController);
    service = module.get<ReservationsService>(ReservationsService);
    concertsService = module.get<ConcertsService>(ConcertsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should have reservationsService and concertsService injected', () => {
    expect(service).toBeDefined();
    expect(concertsService).toBeDefined();
    expect(controller).toBeInstanceOf(ReservationsController);
  });

  it('should create controller with service injection', () => {
    const testConcertsService = new ConcertsService();
    const testReservationsService = new ReservationsService(
      testConcertsService,
    );
    const testController = new ReservationsController(testReservationsService);
    expect(testController).toBeDefined();
    expect(Array.isArray(testController.getHistory())).toBe(true);
  });

  describe('create', () => {
    it('should create a reservation', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      const result = controller.create(createReservationDto);

      expect(result).toBeDefined();
      expect(result.concertId).toBe(createReservationDto.concertId);
      expect(result.username).toBe(createReservationDto.username);
      expect(result.action).toBe(createReservationDto.action);
    });

    it('should call service.create with correct dto', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createSpy = jest.spyOn(service, 'create');
      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      controller.create(createReservationDto);
      expect(createSpy).toHaveBeenCalledWith(createReservationDto);
    });
  });

  describe('getHistory', () => {
    it('should return an array of history entries', () => {
      const result = controller.getHistory();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should call service.getHistory', () => {
      const getHistorySpy = jest.spyOn(service, 'getHistory');
      controller.getHistory();
      expect(getHistorySpy).toHaveBeenCalled();
    });
  });

  describe('getUserReservations', () => {
    it('should return reservations for a user', () => {
      const username = 'testuser';
      const result = controller.getUserReservations(username);
      expect(Array.isArray(result)).toBe(true);
    });

    it('should call service.getUserReservations with correct username', () => {
      const getUserReservationsSpy = jest.spyOn(service, 'getUserReservations');
      const username = 'testuser';
      controller.getUserReservations(username);
      expect(getUserReservationsSpy).toHaveBeenCalledWith(username);
    });
  });
});
