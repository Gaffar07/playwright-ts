import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../../utils/BaseActions';
import type { Room } from '../../api/BookingApi';

/** Admin > Rooms: one row per room. Needs a logged-in admin (see the `adminSession` fixture). */
export class AdminRoomsPage extends BaseActions {
  static readonly url = /\/admin\/rooms$/;

  readonly roomRows: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    super(page);
    this.roomRows = this.byTestId('roomlisting');
    this.createButton = this.byRole('button', 'Create');
  }

  async open(): Promise<void> {
    await this.navigateTo('/admin/rooms');
    await this.verifyUrl(AdminRoomsPage.url);
    await this.verifyVisible(this.createButton);
  }

  roomRow(room: Pick<Room, 'roomid'>): Locator {
    return this.page.locator(`#room${room.roomid}`);
  }

  /** Columns: Room # | Type | Accessible | Price | Room details */
  async verifyRoomListed(room: Room): Promise<void> {
    await this.verifyText(this.roomRow(room).locator('p'), [
      room.roomName,
      room.type,
      String(room.accessible),
      String(room.roomPrice),
      room.features.join(', '),
    ]);
  }

  async verifyRoomNotListed(room: Pick<Room, 'roomid'>): Promise<void> {
    await this.verifyNotPresent(this.roomRow(room));
  }
}
