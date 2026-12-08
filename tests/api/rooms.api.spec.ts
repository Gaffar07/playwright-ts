import { test, expect } from '../../fixtures/booking';
import { ENDPOINTS } from '../../api/endpoints';
import { authHeaders } from '../../api/token';
import { buildRoom } from '../../testData/bookingData';
import type { Room } from '../../api/types';

// `api` comes from ApiContext and knows the base URL only. Each test gives the
// endpoint, the body (`data`) and the headers. A call without `headers` is a
// call without a token.

test.describe('Rooms API', { tag: ['@api', '@rooms'] }, () => {
  test('[Happy] GET /api/room lists rooms', async ({ api, token }) => {
    const response = await api.get(ENDPOINTS.rooms, { headers: authHeaders(token) });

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

  test('[Happy] POST /api/room creates a room', async ({ api, token }) => {
    const headers = authHeaders(token);
    const payload = buildRoom();

    const response = await api.post(ENDPOINTS.rooms, { data: payload, headers });

    expect(response.status()).toBe(201);
    const created = (await response.json()) as Room;
    try {
      expect(created).toEqual({ ...payload, roomid: expect.any(Number) });
      // It can be read back, alone and in the list.
      expect(await (await api.get(ENDPOINTS.room(created.roomid), { headers })).json()).toEqual(created);
      expect((await (await api.get(ENDPOINTS.rooms, { headers })).json()).rooms).toContainEqual(created);
    } finally {
      await api.delete(ENDPOINTS.room(created.roomid), { headers });
    }
  });

  test('[Happy] GET /api/room/:id returns the room', async ({ api, token, room }) => {
    const response = await api.get(ENDPOINTS.room(room.roomid), { headers: authHeaders(token) });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(room);
  });

  test('[Happy] PUT /api/room/:id updates the room', async ({ api, token, room }) => {
    const headers = authHeaders(token);
    const changes = { ...room, type: 'Family', roomPrice: 399, accessible: false };

    const response = await api.put(ENDPOINTS.room(room.roomid), { data: changes, headers });

    expect(response.status()).toBe(202);
    expect(await response.json()).toEqual(changes);
    expect(await (await api.get(ENDPOINTS.room(room.roomid), { headers })).json()).toEqual(changes);
  });

  test('[Happy] DELETE /api/room/:id removes the room', async ({ api, token, room }) => {
    const headers = authHeaders(token);

    const response = await api.delete(ENDPOINTS.room(room.roomid), { headers });

    expect(response.status()).toBe(202);
    const { rooms } = (await (await api.get(ENDPOINTS.rooms, { headers })).json()) as { rooms: Room[] };
    expect(rooms.map((r) => r.roomid)).not.toContain(room.roomid);
    // Deleting it again: nothing left to delete.
    expect((await api.delete(ENDPOINTS.room(room.roomid), { headers })).status()).toBe(404);
  });

  test('[Negative] POST /api/room without a token is forbidden', async ({ api, token }) => {
    const payload = buildRoom();

    const response = await api.post(ENDPOINTS.rooms, { data: payload });

    expect(response.status()).toBe(403);
    const list = await api.get(ENDPOINTS.rooms, { headers: authHeaders(token) });
    const { rooms } = (await list.json()) as { rooms: Room[] };
    expect(rooms.map((r) => r.roomName)).not.toContain(payload.roomName);
  });

  test('[Negative] DELETE /api/room/:id without a token is forbidden', async ({ api, token, room }) => {
    const response = await api.delete(ENDPOINTS.room(room.roomid));

    expect(response.status()).toBe(403);
    expect((await api.get(ENDPOINTS.room(room.roomid), { headers: authHeaders(token) })).status()).toBe(200);
  });

  test('[Negative] POST /api/room needs a room name and a price above zero', async ({ api, token }) => {
    const response = await api.post(ENDPOINTS.rooms, {
      data: buildRoom({ roomName: '', roomPrice: 0 }),
      headers: authHeaders(token),
    });

    expect(response.status()).toBe(400);
    expect((await response.json()).error).toBe('BAD_REQUEST');
  });

  test('[Negative] POST /api/room rejects an unknown room type', async ({ api, token }) => {
    const headers = authHeaders(token);
    const payload = { ...buildRoom(), type: 'Castle' };

    const response = await api.post(ENDPOINTS.rooms, { data: payload, headers });

    expect(response.status()).toBe(400);
    const { rooms } = (await (await api.get(ENDPOINTS.rooms, { headers })).json()) as { rooms: Room[] };
    expect(rooms.map((r) => r.roomName)).not.toContain(payload.roomName);
  });
});
