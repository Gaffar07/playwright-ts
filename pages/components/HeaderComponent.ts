import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../../utils/BaseActions';

/** Header shown on every logged-in page: title, cart icon/badge and the burger menu. */
export class HeaderComponent extends BaseActions {
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly openMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly catalogLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    super(page);
    this.title = this.byTestId('title');
    this.cartLink = this.byTestId('shopping-cart-link');
    this.cartBadge = this.byTestId('shopping-cart-badge');
    this.openMenuButton = this.byRole('button', 'Open Menu');
    this.closeMenuButton = this.byRole('button', 'Close Menu');
    this.allItemsLink = this.byTestId('inventory-sidebar-link');
    this.catalogLink = this.byTestId('dynamic-catalog-sidebar-link');
    this.aboutLink = this.byTestId('about-sidebar-link');
    this.logoutLink = this.byTestId('logout-sidebar-link');
    this.resetAppStateLink = this.byTestId('reset-sidebar-link');
  }

  async openCart(): Promise<void> {
    await this.click(this.cartLink);
  }

  async openMenu(): Promise<void> {
    await this.click(this.openMenuButton);
  }

  async closeMenu(): Promise<void> {
    await this.click(this.closeMenuButton);
  }

  async goToAllItems(): Promise<void> {
    await this.openMenu();
    await this.click(this.allItemsLink);
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.click(this.logoutLink);
  }

  async resetAppState(): Promise<void> {
    await this.openMenu();
    await this.click(this.resetAppStateLink);
  }

  /** 0 means the badge is not shown at all. */
  async verifyCartCount(count: number): Promise<void> {
    if (count === 0) await this.verifyNotPresent(this.cartBadge);
    else await this.verifyText(this.cartBadge, String(count));
  }

  async verifyTitle(text: string): Promise<void> {
    await this.verifyText(this.title, text);
  }

  async verifyMenuOpen(): Promise<void> {
    for (const link of [
      this.allItemsLink,
      this.catalogLink,
      this.aboutLink,
      this.logoutLink,
      this.resetAppStateLink,
      this.closeMenuButton,
    ]) {
      await this.verifyVisible(link);
    }
  }

  async verifyMenuClosed(): Promise<void> {
    await this.verifyHidden(this.allItemsLink);
    await this.verifyHidden(this.aboutLink);
    await this.verifyHidden(this.closeMenuButton);
  }
}
