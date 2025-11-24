export const ERROR_MESSAGES = {
  CONCERT: {
    NOT_FOUND: (id: string) => `Concert with ID ${id} not found`,
  },
  RESERVATION: {
    ALREADY_RESERVED: 'Already reserved this concert',
    NOT_FOUND_TO_CANCEL: 'No reservation found to cancel',
  },
} as const;
