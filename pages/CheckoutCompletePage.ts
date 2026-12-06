import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';

/** Checkout: Complete! (/checkout-complete.html). */
export class CheckoutCompletePage extends BaseActions {
  static readonly path = '/checkout-complete.html';
  static readonly url = /\/checkout-complete\.html$/;

  readonly header: HeaderComponent;
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;
  readonly downloadPdfButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.completeHeader = this.byTestId('complete-header');
    this.completeText = this.byTestId('complete-text');
    this.backHomeButton = this.byTestId('back-to-products');
    this.downloadPdfButton = this.byTestId('generate-pdf-order');
  }

  async open(): Promise<void> {
    await this.navigateTo(CheckoutCompletePage.path);
  }

  async backHome(): Promise<void> {
    await this.click(this.backHomeButton);
  }

  async verifyLoaded(): Promise<void> {
    await this.verifyVisible(this.completeHeader);
    await this.verifyUrl(CheckoutCompletePage.url);
  }

  async verifyOrderComplete(header: string, text?: string): Promise<void> {
    await this.verifyText(this.completeHeader, header);
    if (text !== undefined) await this.verifyText(this.completeText, text);
  }
}
