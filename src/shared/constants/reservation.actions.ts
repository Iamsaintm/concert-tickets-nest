export const RESERVATION_ACTIONS = {
  RESERVE: 'reserve',
  CANCEL: 'cancel',
} as const;

export const HISTORY_ACTIONS = {
  RESERVE: 'Reserve',
  CANCEL: 'Cancel',
} as const;

export type ReservationAction =
  (typeof RESERVATION_ACTIONS)[keyof typeof RESERVATION_ACTIONS];

export type HistoryAction =
  (typeof HISTORY_ACTIONS)[keyof typeof HISTORY_ACTIONS];
