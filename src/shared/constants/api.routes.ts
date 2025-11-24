export const API_ROUTES = {
  BASE: 'api',
  CONCERTS: 'api/concerts',
  RESERVATIONS: 'api/reservations',
  HISTORY: 'api/history',
  STATS: 'api/stats',
  USER_RESERVATIONS: (username: string) => `api/reservations/user/${username}`,
} as const;
