import type { APIRequestContext, APIResponse } from '@playwright/test';

export type RoomType = 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite';
export type RoomFeature = 'WiFi' | 'TV' | 'Radio' | 'Refreshments' | 'Safe' | 'Views';

/** Body of POST /api/room and PUT /api/room/:id */
export interface RoomPayload {
  roomName: string;
  type: RoomType;
  accessible: boolean;
  description: string;
  image: string;
  roomPrice: number;
  features: RoomFeature[];
}

/** A room as returned by the API. */
export interface Room extends RoomPayload {
  roomid: number;
}

/**
 * Thin client for the booking app REST API.
 *
 * Every method returns the raw APIResponse so a spec can assert the status
 * code itself; the `...AndGet` helpers are for setup code that only wants the
 * data and should fail loudly when the call does not succeed.
 *
 * Auth: POST /api/auth/login answers with a `token` cookie. The request
 * context stores it, so every later call on the same client is authenticated.
 */
export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  // -------------------------------------------------------------------- auth

  login(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/api/auth/login', { data: { username, password } });
  }

  /** Value of the `token` cookie, or undefined when this client is not logged in. */
  async token(): Promise<string | undefined> {
    const { cookies } = await this.request.storageState();
    return cookies.find((c) => c.name === 'token')?.value;
  }

  // ------------------------------------------------------------------- rooms

  getRooms(): Promise<APIResponse> {
    return this.request.get('/api/room');
  }

  getRoom(id: number): Promise<APIResponse> {
    return this.request.get(`/api/room/${id}`);
  }

  createRoom(room: Partial<RoomPayload>): Promise<APIResponse> {
    return this.request.post('/api/room', { data: room });
  }

  updateRoom(id: number, room: RoomPayload): Promise<APIResponse> {
    return this.request.put(`/api/room/${id}`, { data: room });
  }

  deleteRoom(id: number): Promise<APIResponse> {
    return this.request.delete(`/api/room/${id}`);
  }

  // ----------------------------------------------------------- setup helpers

  async createRoomAndGet(room: RoomPayload): Promise<Room> {
    return (await this.ok(await this.createRoom(room), 'create room')).json();
  }

  async updateRoomAndGet(id: number, room: RoomPayload): Promise<Room> {
    return (await this.ok(await this.updateRoom(id, room), 'update room')).json();
  }

  async listRooms(): Promise<Room[]> {
    return (await (await this.ok(await this.getRooms(), 'list rooms')).json()).rooms;
  }

  private async ok(response: APIResponse, action: string): Promise<APIResponse> {
    if (!response.ok()) {
      throw new Error(`Could not ${action}: ${response.status()} ${await response.text()}`);
    }
    return response;
  }
}
