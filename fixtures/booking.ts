import { test as base, type APIRequestContext } from '@playwright/test';
import { ApiContext } from '../api/ApiContext';
import { TOKEN_COOKIE, authHeaders, getToken } from '../api/token';
import { ENDPOINTS } from '../api/endpoints';
import type { Room } from '../api/types';
import { RoomDetailsPage } from '../pages/booking/RoomDetailsPage';
import { AdminRoomsPage } from '../pages/booking/AdminRoomsPage';
import { buildRoom } from '../testData/bookingData';
import { ENV } from '../config/env';

type BookingFixtures = {
  /**
   * Request context from ApiContext: bound to the base URL only. It carries no
   * token - the test passes endpoint, body and headers on each call.
   */
  api: APIRequestContext;
  /** Admin token from the login API. Send it yourself: `headers: authHeaders(token)`. */
  token: string;
  /** A room created through the API before the test and deleted after it. */
  room: Room;
  /** Logs the browser in as admin by reusing the API token (no login form). */
  adminSession: void;
  roomDetailsPage: RoomDetailsPage;
  adminRoomsPage: AdminRoomsPage;
};

/**
 * `test` for the booking app (projects "api" and "hybrid"):
 *   test('...', async ({ api, token }) => {
 *     await api.post(ENDPOINTS.rooms, { data: buildRoom(), headers: authHeaders(token) });
 *   })
 */
export const test = base.extend<BookingFixtures>({
  api: async ({}, use) => {
    const api = await ApiContext.create();
    await use(api);
    await api.dispose();
  },

  // Its own context: a login stores the token cookie in the context that made
  // the call, and `api` must stay free of it.
  token: async ({}, use) => {
    const context = await ApiContext.create();
    const token = await getToken(context, ENV.booking.adminUsername, ENV.booking.adminPassword);
    await context.dispose();
    await use(token);
  },

  room: async ({ api, token }, use) => {
    const headers = authHeaders(token);
    const response = await api.post(ENDPOINTS.rooms, { data: buildRoom(), headers });
    if (!response.ok()) {
      throw new Error(`Could not create the room: ${response.status()} ${await response.text()}`);
    }
    const room = (await response.json()) as Room;
    await use(room);
    // 404 = the test already deleted it, which is fine.
    await api.delete(ENDPOINTS.room(room.roomid), { headers });
  },

  adminSession: async ({ context, token }, use) => {
    await context.addCookies([{ name: TOKEN_COOKIE, value: token, url: ENV.booking.baseUrl }]);
    await use();
  },

  roomDetailsPage: async ({ page }, use) => use(new RoomDetailsPage(page)),
  adminRoomsPage: async ({ page }, use) => use(new AdminRoomsPage(page)),
});

export { expect } from '@playwright/test';
