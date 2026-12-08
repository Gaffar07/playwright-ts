import { test as base, type APIRequestContext } from '@playwright/test';
import { BookingApi, type Room } from '../api/BookingApi';
import { RoomDetailsPage } from '../pages/booking/RoomDetailsPage';
import { AdminRoomsPage } from '../pages/booking/AdminRoomsPage';
import { buildRoom } from '../testData/bookingData';
import { ENV } from '../config/env';

type BookingFixtures = {
  /** API client that is NOT logged in. */
  anonymousApi: BookingApi;
  /** API client logged in as the admin of the selected environment. */
  adminApi: BookingApi;
  /** A room created through the API before the test and deleted after it. */
  room: Room;
  /** Logs the browser in as admin by reusing the API token (no login form). */
  adminSession: void;
  roomDetailsPage: RoomDetailsPage;
  adminRoomsPage: AdminRoomsPage;
};

/**
 * `test` for the booking app (projects "api" and "hybrid"):
 *   test('...', async ({ adminApi, room, adminRoomsPage }) => { ... })
 */
export const test = base.extend<BookingFixtures>({
  anonymousApi: async ({ playwright }, use) => {
    const context = await newApiContext(playwright.request);
    await use(new BookingApi(context));
    await context.dispose();
  },

  adminApi: async ({ playwright }, use) => {
    const context = await newApiContext(playwright.request);
    const api = new BookingApi(context);
    const login = await api.login(ENV.booking.adminUsername, ENV.booking.adminPassword);
    if (!login.ok()) {
      throw new Error(`Admin API login failed with status ${login.status()}`);
    }
    await use(api);
    await context.dispose();
  },

  room: async ({ adminApi }, use) => {
    const room = await adminApi.createRoomAndGet(buildRoom());
    await use(room);
    // 404 = the test already deleted it, which is fine.
    await adminApi.deleteRoom(room.roomid);
  },

  adminSession: async ({ context, adminApi }, use) => {
    const token = await adminApi.token();
    if (!token) throw new Error('Admin API login did not return a token cookie');
    await context.addCookies([{ name: 'token', value: token, url: ENV.booking.baseUrl }]);
    await use();
  },

  roomDetailsPage: async ({ page }, use) => use(new RoomDetailsPage(page)),
  adminRoomsPage: async ({ page }, use) => use(new AdminRoomsPage(page)),
});

function newApiContext(request: { newContext: (o: { baseURL: string }) => Promise<APIRequestContext> }) {
  return request.newContext({ baseURL: ENV.booking.baseUrl });
}

export { expect } from '@playwright/test';
