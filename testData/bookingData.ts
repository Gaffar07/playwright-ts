import type { RoomPayload } from '../api/BookingApi';

/**
 * A valid room with a unique name and description, so tests running in
 * parallel (and other people using the shared demo app) never collide.
 */
export function buildRoom(overrides: Partial<RoomPayload> = {}): RoomPayload {
  const unique = `${Date.now() % 100_000}${Math.floor(100 + Math.random() * 900)}`;
  return {
    roomName: unique,
    type: 'Suite',
    accessible: true,
    description: `Created by an API test ${unique}`,
    image: '/images/room1.jpg',
    roomPrice: 321,
    features: ['WiFi', 'TV'],
    ...overrides,
  };
}

export const BOOKING_USERS = {
  wrongPassword: 'not-the-password',
};
