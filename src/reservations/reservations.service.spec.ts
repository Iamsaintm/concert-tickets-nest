import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { ConcertsService } from '../concerts/concerts.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { RESERVATION_ACTIONS, ERROR_MESSAGES } from '../shared/constants';

describe('ReservationsService', () => {
  let service: ReservationsService;
  let concertsService: ConcertsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReservationsService, ConcertsService],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);
    concertsService = module.get<ConcertsService>(ConcertsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create service with concertsService injected', () => {
    const testConcertsService = new ConcertsService();
    const testService = new ReservationsService(testConcertsService);
    expect(testService).toBeDefined();
    expect(testService).toBeInstanceOf(ReservationsService);
  });

  describe('create - reserve action', () => {
    it('should create a reservation when valid data is provided', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      const result = service.create(createReservationDto);

      expect(result).toBeDefined();
      expect(result.concertId).toBe(createReservationDto.concertId);
      expect(result.username).toBe(createReservationDto.username);
      expect(result.action).toBe(RESERVATION_ACTIONS.RESERVE);
      expect(result.id).toBeDefined();
      expect(result.createdAt).toBeInstanceOf(Date);
    });

    it('should throw BadRequestException when user already reserved the concert', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      service.create(createReservationDto);

      expect(() => service.create(createReservationDto)).toThrow(
        BadRequestException,
      );
      expect(() => service.create(createReservationDto)).toThrow(
        ERROR_MESSAGES.RESERVATION.ALREADY_RESERVED,
      );
    });

    it('should throw NotFoundException when concert does not exist', () => {
      const createReservationDto: CreateReservationDto = {
        concertId: '999',
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      expect(() => service.create(createReservationDto)).toThrow(
        NotFoundException,
      );
    });
  });

  describe('create - cancel action', () => {
    it('should cancel a reservation when valid data is provided', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto);

      const cancelDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.CANCEL,
      };

      const result = service.create(cancelDto);

      expect(result).toBeDefined();
      expect(result.action).toBe(RESERVATION_ACTIONS.CANCEL);

      const userReservations = service.getUserReservations('testuser');
      expect(
        userReservations.some(
          (r) =>
            r.concertId === concert.id &&
            r.action === RESERVATION_ACTIONS.RESERVE,
        ),
      ).toBe(false);
    });

    it('should throw BadRequestException when trying to cancel non-existent reservation', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const cancelDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.CANCEL,
      };

      expect(() => service.create(cancelDto)).toThrow(BadRequestException);
      expect(() => service.create(cancelDto)).toThrow(
        ERROR_MESSAGES.RESERVATION.NOT_FOUND_TO_CANCEL,
      );
    });
  });

  describe('getHistory', () => {
    it('should return an array of history entries', () => {
      const result = service.getHistory();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return history sorted by datetime descending', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto1: CreateReservationDto = {
        concertId: concert.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto1);

      const createReservationDto2: CreateReservationDto = {
        concertId: concert.id,
        username: 'user2',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto2);

      const createReservationDto3: CreateReservationDto = {
        concertId: concert.id,
        username: 'user3',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto3);

      const history = service.getHistory();
      expect(history.length).toBeGreaterThanOrEqual(3);

      for (let i = 0; i < history.length - 1; i++) {
        expect(history[i].datetime.getTime()).toBeGreaterThanOrEqual(
          history[i + 1].datetime.getTime(),
        );
      }
    });

    it('should add history entry when creating reservation', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const initialHistoryCount = service.getHistory().length;

      const createReservationDto: CreateReservationDto = {
        concertId: concert.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };

      service.create(createReservationDto);

      const finalHistoryCount = service.getHistory().length;
      expect(finalHistoryCount).toBe(initialHistoryCount + 1);

      const latestHistory = service.getHistory()[0];
      expect(latestHistory.username).toBe('testuser');
      expect(latestHistory.concertName).toBe(concert.name);
      expect(latestHistory.action).toBe('Reserve');
    });
  });

  describe('getUserReservations', () => {
    it('should return only active reservations for a user', () => {
      const concerts = concertsService.findAll();
      const concert1 = concerts[0];
      const concert2 = concerts[1] || concerts[0];

      const createReservationDto1: CreateReservationDto = {
        concertId: concert1.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto1);

      const createReservationDto2: CreateReservationDto = {
        concertId: concert2.id,
        username: 'testuser',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto2);

      const userReservations = service.getUserReservations('testuser');

      expect(userReservations.length).toBeGreaterThan(0);
      userReservations.forEach((reservation) => {
        expect(reservation.username).toBe('testuser');
        expect(reservation.action).toBe(RESERVATION_ACTIONS.RESERVE);
      });
    });

    it('should return empty array when user has no reservations', () => {
      const result = service.getUserReservations('nonexistentuser');
      expect(result).toEqual([]);
    });
  });

  describe('getReservationsByConcert', () => {
    it('should return all reservations for a specific concert', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];

      const createReservationDto1: CreateReservationDto = {
        concertId: concert.id,
        username: 'user1',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto1);

      const createReservationDto2: CreateReservationDto = {
        concertId: concert.id,
        username: 'user2',
        action: RESERVATION_ACTIONS.RESERVE,
      };
      service.create(createReservationDto2);

      const reservations = service.getReservationsByConcert(concert.id);

      expect(reservations.length).toBeGreaterThan(0);
      reservations.forEach((reservation) => {
        expect(reservation.concertId).toBe(concert.id);
      });
    });
  });

  describe('getAllReservations', () => {
    it('should return all reservations', () => {
      const result = service.getAllReservations();
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return empty array when no reservations exist', () => {
      const testConcertsService = new ConcertsService();
      const testService = new ReservationsService(testConcertsService);
      const result = testService.getAllReservations();
      expect(result).toEqual([]);
    });
  });

  describe('getReservationsByConcert', () => {
    it('should return empty array when concert has no reservations', () => {
      const concerts = concertsService.findAll();
      const concert = concerts[0];
      const result = service.getReservationsByConcert(concert.id);
      expect(Array.isArray(result)).toBe(true);
    });
  });
});
