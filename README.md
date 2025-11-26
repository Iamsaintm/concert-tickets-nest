# Concert Tickets Backend

Backend API for concert ticket booking system built with [NestJS](https://nestjs.com/) framework.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [Architecture Overview](#architecture-overview)
- [Libraries and Packages](#libraries-and-packages)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Yarn** package manager - [Installation Guide](https://yarnpkg.com/getting-started/install)

You can verify your installations by running:

```bash
node --version
yarn --version
```

## 🔧 Installation

1. Clone the repository (if not already done):

```bash
git clone <repository-url>
cd concert-tickets-backend
```

2. Install dependencies:

```bash
yarn install
```

## 🏃 Running the Application

### Development Mode

```bash
# Start the application in development mode with auto-reload
yarn start:dev
```

The application will run on `http://localhost:3000`

### Production Mode

```bash
# Build the application
yarn build

# Start the production server
yarn start:prod
```

### Other Commands

```bash
# Start without watch mode
yarn start

# Start in debug mode
yarn start:debug
```

## 🧪 Testing

### Run Unit Tests

```bash
# Run all unit tests
yarn test

# Run tests in watch mode
yarn test:watch

# Run tests with coverage report
yarn test:cov
```

## 🏗️ Architecture Overview

This application follows a **modular architecture** using NestJS framework, which implements a clean separation of concerns:

### Architecture Pattern

- **Modular Architecture**: The application is organized into feature modules (Concerts, Reservations, Stats)
- **Layered Architecture**: Each module follows Controller → Service pattern
- **Dependency Injection**: NestJS's built-in DI container manages dependencies

### Key Components

1. **Modules**: Organize code into feature-based modules
   - `AppModule`: Root module that imports all feature modules
   - `ConcertsModule`: Manages concert CRUD operations
   - `ReservationsModule`: Handles ticket reservations and cancellations
   - `StatsModule`: Provides statistics and analytics

2. **Controllers**: Handle HTTP requests and responses
   - Route incoming requests to appropriate service methods
   - Validate request data using DTOs (Data Transfer Objects)
   - Return appropriate HTTP status codes

3. **Services**: Contain business logic
   - Process data and implement core functionality
   - Handle data validation and business rules
   - Manage in-memory data storage (can be replaced with database)

4. **DTOs**: Define data structures for request/response validation
   - Use `class-validator` decorators for validation
   - Automatically validated by global `ValidationPipe`

5. **Interfaces**: Define TypeScript types for type safety

6. **Constants**: Centralized configuration and constants
   - Server configuration (ports, CORS settings)
   - Error messages
   - Reservation actions

### Data Flow

```
Client Request → Controller → Service → Business Logic → Response
                     ↓
                  Validation (DTO)
```

### Error Handling

- Global `ValidationPipe` validates all incoming requests
- Server-side validation using `class-validator`
- Error responses are formatted consistently
- CORS enabled for frontend communication

## 📚 Libraries and Packages

### Core Dependencies

- **@nestjs/common** (^11.0.1): Core NestJS framework utilities and decorators
- **@nestjs/core** (^11.0.1): Core NestJS framework functionality
- **@nestjs/platform-express** (^11.0.1): Express adapter for NestJS HTTP server
- **class-transformer** (^0.5.1): Transforms plain objects to class instances and vice versa
- **class-validator** (^0.14.3): Decorator-based validation library for DTOs
- **reflect-metadata** (^0.2.2): Polyfill for metadata reflection API (required by NestJS)
- **rxjs** (^7.8.1): Reactive programming library used by NestJS

### Development Dependencies

- **@nestjs/cli** (^11.0.0): NestJS command-line interface for scaffolding and building
- **@nestjs/testing** (^11.0.1): Testing utilities for NestJS applications
- **jest** (^30.0.0): JavaScript testing framework
- **ts-jest** (^29.2.5): TypeScript preprocessor for Jest
- **supertest** (^7.0.0): HTTP assertion library for testing API endpoints
- **typescript** (^5.7.3): TypeScript compiler
- **eslint** (^9.18.0): Code linting tool
- **prettier** (^3.4.2): Code formatter

### Package Roles

- **NestJS Framework**: Provides modular architecture, dependency injection, and decorators
- **class-validator**: Validates incoming request data against DTO schemas
- **class-transformer**: Transforms plain objects to class instances for validation
- **Jest**: Unit and integration testing framework
- **TypeScript**: Provides type safety and modern JavaScript features

## 🔌 API Endpoints

### Concerts

- `GET /api/concerts` - Get all concerts
- `POST /api/concerts` - Create a new concert (Admin only)
- `DELETE /api/concerts/:id` - Delete a concert (Admin only)

### Reservations

- `POST /api/reservations` - Create or cancel a reservation
- `GET /api/reservations/user/:username` - Get user's reservations
- `GET /api/history` - Get all reservation history (Admin only)

### Statistics

- `GET /api/stats` - Get system statistics

## 📁 Project Structure

```
src/
├── app.controller.ts          # Root controller
├── app.controller.spec.ts     # Root controller tests
├── app.module.ts              # Root module (imports all feature modules)
├── app.service.ts             # Root service
├── main.ts                    # Application entry point (bootstrap)
│
├── concerts/                  # Concerts feature module
│   ├── concerts.controller.ts
│   ├── concerts.controller.spec.ts
│   ├── concerts.service.ts
│   ├── concerts.service.spec.ts
│   ├── concerts.module.ts
│   ├── dto/
│   │   └── create-concert.dto.ts
│   └── interfaces/
│       └── concert.interface.ts
│
├── reservations/              # Reservations feature module
│   ├── reservations.controller.ts
│   ├── reservations.controller.spec.ts
│   ├── reservations.service.ts
│   ├── reservations.service.spec.ts
│   ├── reservations.module.ts
│   ├── dto/
│   │   └── create-reservation.dto.ts
│   └── interfaces/
│       ├── reservation.interface.ts
│       └── history.interface.ts
│
├── stats/                     # Statistics feature module
│   ├── stats.controller.ts
│   ├── stats.controller.spec.ts
│   ├── stats.service.ts
│   ├── stats.service.spec.ts
│   ├── stats.module.ts
│   └── dto/
│       └── stats.dto.ts
│
└── shared/                    # Shared utilities and constants
    └── constants/
        ├── index.ts
        ├── server.config.ts
        ├── error.messages.ts
        └── reservation.actions.ts

test/                          # E2E tests
└── app.e2e-spec.ts

dist/                          # Compiled JavaScript (generated)
coverage/                      # Test coverage reports (generated)
```

## 🔒 Environment Configuration

The application uses default configuration in `src/shared/constants/server.config.ts`:

- **Backend Port**: 3000 (configurable via `PORT` environment variable)
- **Frontend URL**: http://localhost:3001 (for CORS)
- **API Base Path**: `/api`

## 📝 License

MIT

## 🔗 Related Projects

- [Concert Tickets Frontend](../concert-tickets-frontend) - Next.js frontend application
