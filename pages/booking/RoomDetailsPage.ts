import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../../utils/BaseActions';
import type { Room } from '../../api/BookingApi';

/** Public room page: /reservation/<roomid> */
export class RoomDetailsPage extends BaseActions {
  readonly title: Locator;
  readonly description: Locator;
  readonly features: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.getByRole('heading', { level: 1 });
    this.description = page.locator('h2:has-text("Room Description") + *');
    this.features = page.locator('h2:has-text("Room Features") + *');
  }

  async open(room: Pick<Room, 'roomid'>): Promise<void> {
    await this.navigateTo(`/reservation/${room.roomid}`);
  }

  async verifyRoom(room: Room): Promise<void> {
    await this.verifyUrl(new RegExp(`/reservation/${room.roomid}(\\?|$)`));
    await this.verifyText(this.title, `${room.type} Room`);
    await this.verifyContainsText(this.description, room.description);
    for (const feature of room.features) {
      await this.verifyContainsText(this.features, feature);
    }
  }
}
