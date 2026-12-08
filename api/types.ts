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
