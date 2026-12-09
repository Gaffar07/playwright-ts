import { test,expect  } from '../../fixtures/booking';
import { ENDPOINTS } from '../../api/endpoints';
import { authHeaders } from '../../api/token';
import type { Room } from '../../api/types';

/**
 * Hybrid tests: the room is created / changed / deleted through the API
 * (fast, no UI clicks for setup) and the result is verified in the browser.
 *
 * Fixtures (fixtures/booking.ts):
 *   room         - created by API before the test, deleted by API after it
 *   adminSession - puts the API login token in the browser, so the admin
 *                  panel opens without going through the login form
 *
 * The UI checks use the admin panel and the room's own public page. The
 * public front page ("/") is not used: the demo site serves it from a
 * long-lived cache, so a room created a moment ago is not on it.
 */
test.describe('Room created by API is shown in the UI', { tag: ['@hybrid', '@rooms'] }, () => {
  test('[Happy] Room created by API is listed in the admin panel', async ({
    room,
    adminSession,
    adminRoomsPage,
  }) => {
    await adminRoomsPage.open();

    await adminRoomsPage.verifyRoomListed(room);
  });

  test('[Happy] Room created by API has a public room page', async ({ room, roomDetailsPage }) => {
    await roomDetailsPage.open(room);

    await roomDetailsPage.verifyRoom(room);
  });

  test('[Happy] Room updated by API shows the new values in the UI', async ({
    room,
    api,
    token,
    adminSession,
    adminRoomsPage,
    roomDetailsPage,
  }) => {
    const response = await api.put(ENDPOINTS.room(room.roomid), {
      headers: authHeaders(token),
      data: {
        ...room,
        type: 'Family',
        roomPrice: 399,
        description: `${room.description} (updated)`,
        features: ['Safe', 'Views'],
      },
    });
    const updated = (await response.json()) as Room;

    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomListed(updated);

    await roomDetailsPage.open(updated);
    await roomDetailsPage.verifyRoom(updated);
  });

  test('[Happy] Room deleted by API disappears from the admin panel', async ({
    room,
    api,
    token,
    adminSession,
    adminRoomsPage,
  }) => {
    // It is there first, so "not listed" below really proves the delete.
    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomListed(room);

    await api.delete(ENDPOINTS.room(room.roomid), { headers: authHeaders(token) });

    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomNotListed(room);
  });

test('[Hybrid] Create a user by API, then check it in the browser @hybrid', async ({ api, page }) => {
  // API part: uses the token-carrying client
  const response = await api.post('/api/users', { data: { name: 'Gaffar', job: 'leader' } });
  expect(response.status()).toBe(201);

  // UI part: uses the browser page
  await page.goto('/');
});



});
