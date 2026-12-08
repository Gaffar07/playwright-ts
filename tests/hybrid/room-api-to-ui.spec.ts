import { test } from '../../fixtures/booking';
import type { RoomType } from '../../api/BookingApi';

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
    adminApi,
    adminSession,
    adminRoomsPage,
    roomDetailsPage,
  }) => {
    const { roomid, ...current } = room;
    const updated = await adminApi.updateRoomAndGet(roomid, {
      ...current,
      type: 'Family' as RoomType,
      roomPrice: 399,
      description: `${current.description} (updated)`,
      features: ['Safe', 'Views'],
    });

    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomListed(updated);

    await roomDetailsPage.open(updated);
    await roomDetailsPage.verifyRoom(updated);
  });

  test('[Happy] Room deleted by API disappears from the admin panel', async ({
    room,
    adminApi,
    adminSession,
    adminRoomsPage,
  }) => {
    // It is there first, so "not listed" below really proves the delete.
    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomListed(room);

    await adminApi.deleteRoom(room.roomid);

    await adminRoomsPage.open();
    await adminRoomsPage.verifyRoomNotListed(room);
  });
});
