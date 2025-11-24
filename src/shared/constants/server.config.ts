export const SERVER_CONFIG = {
  PORT: {
    DEFAULT: 3000,
    FRONTEND: 3001,
  },
  CORS: {
    ORIGIN: 'http://localhost:3001',
    CREDENTIALS: true,
  },
  URL: {
    BASE: (port: number) => `http://localhost:${port}`,
    DEFAULT: 'http://localhost:3000',
  },
} as const;
