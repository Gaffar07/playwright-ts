/**
 * Every endpoint of the API, in one place. Paths are relative to
 * BOOKING_BASE_URL (env/.env.<ENV>). Tests pass one of these to
 * api.get / api.post / api.put / api.delete - nothing else is needed.
 */
export const ENDPOINTS = {
  /** POST - get a token */
  login: '/api/auth/login',
  /** GET list, POST create */
  rooms: '/api/room',
  /** GET one, PUT update, DELETE */
  room: (id: number) => `/api/room/${id}`,
};
