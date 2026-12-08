import { test, expect } from '../../fixtures/booking';
import { buildRoom } from '../../testData/bookingData';
import type { Room, RoomType } from '../../api/BookingApi';

test.describe('Rooms API', { tag: ['@api', '@rooms'] }, () => {
  test('[Happy] GET /api/room lists rooms without authentication', async ({ anonymousApi }) => {
    const response = await anonymousApi.getRooms();

    expect(response.status()).toBe(200);
    const { rooms } = (await response.json()) as { rooms: Room[] };
    expect(rooms.length).toBeGreaterThan(0);
    for (const room of rooms) {
      expect(room).toEqual({
        roomid: expect.any(Number),
        roomName: expect.any(String),
        type: expect.any(String),
        accessible: expect.any(Boolean),
        description: expect.any(String),
        image: expect.any(String),
        roomPrice: expect.any(Number),
        features: expect.any(Array),
      });
    }
  });

  test('[Happy] POST /api/room creates a room', async ({ adminApi }) => {
    const payload = buildRoom();

    const response = await adminApi.createRoom(payload);

    expect(response.status()).toBe(201);
    const created = (await response.json()) as Room;
    try {
      expect(created).toEqual({ ...payload, roomid: expect.any(Number) });
      // It can be read back, alone and in the list.
      expect(await (await adminApi.getRoom(created.roomid)).json()).toEqual(created);
      expect(await adminApi.listRooms()).toContainEqual(created);
    } finally {
      await adminApi.deleteRoom(created.roomid);
    }
  });

  test('[Happy] GET /api/room/:id returns the room', async ({ anonymousApi, room }) => {
    const response = await anonymousApi.getRoom(room.roomid);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(room);
  });

  test('[Happy] PUT /api/room/:id updates the room', async ({ adminApi, room }) => {
    const { roomid, ...current } = room;
    const changes = { ...current, type: 'Family' as RoomType, roomPrice: 399, accessible: false };

    const response = await adminApi.updateRoom(roomid, changes);

    expect(response.status()).toBe(202);
    expect(await response.json()).toEqual({ ...changes, roomid });
    expect(await (await adminApi.getRoom(roomid)).json()).toEqual({ ...changes, roomid });
  });

  test('[Happy] DELETE /api/room/:id removes the room', async ({ adminApi, room }) => {
    const response = await adminApi.deleteRoom(room.roomid);

    expect(response.status()).toBe(202);
    expect((await adminApi.listRooms()).map((r) => r.roomid)).not.toContain(room.roomid);
    // Deleting it again: nothing left to delete.
    expect((await adminApi.deleteRoom(room.roomid)).status()).toBe(404);
  });

  test('[Negative] Creating a room without authentication is forbidden', async ({ anonymousApi, adminApi }) => {
    const payload = buildRoom();

    const response = await anonymousApi.createRoom(payload);

    expect(response.status()).toBe(403);
    expect((await adminApi.listRooms()).map((r) => r.roomName)).not.toContain(payload.roomName);
  });

  test('[Negative] Deleting a room without authentication is forbidden', async ({ anonymousApi, room }) => {
    const response = await anonymousApi.deleteRoom(room.roomid);

    expect(response.status()).toBe(403);
    expect((await anonymousApi.getRoom(room.roomid)).status()).toBe(200);
  });

  test('[Negative] Room name and a price above zero are required', async ({ adminApi }) => {
    const response = await adminApi.createRoom({ ...buildRoom(), roomName: '', roomPrice: 0 });

    expect(response.status()).toBe(400);
    expect((await response.json()).error).toBe('BAD_REQUEST');
  });

  test('[Negative] Unknown room type is rejected', async ({ adminApi }) => {
    const payload = { ...buildRoom(), type: 'Castle' as RoomType };

    const response = await adminApi.createRoom(payload);

    expect(response.status()).toBe(400);
    expect((await adminApi.listRooms()).map((r) => r.roomName)).not.toContain(payload.roomName);
  });
});
