import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';

/** Checkout step two: Overview (/checkout-step-two.html). */
export class CheckoutOverviewPage extends BaseActions {
  static readonly path = '/checkout-step-two.html';
  static readonly url = /\/checkout-step-two\.html$/;

  readonly header: HeaderComponent;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.itemNames = this.byTestId('inventory-item-name');
    this.itemPrices = this.byTestId('inventory-item-price');
    this.paymentInfo = this.byTestId('payment-info-value');
    this.shippingInfo = this.byTestId('shipping-info-value');
    this.subtotalLabel = this.byTestId('subtotal-label');
    this.taxLabel = this.byTestId('tax-label');
    this.totalLabel = this.byTestId('total-label');
    this.finishButton = this.byTestId('finish');
    this.cancelButton = this.byTestId('cancel');
  }

  async open(): Promise<void> {
    await this.navigateTo(CheckoutOverviewPage.path);
  }

  async finish(): Promise<void> {
    await this.click(this.finishButton);
  }

  async cancel(): Promise<void> {
    await this.click(this.cancelButton);
  }

  async verifyLoaded(): Promise<void> {
    await this.verifyVisible(this.finishButton);
    await this.verifyUrl(CheckoutOverviewPage.url);
  }

  async verifyItemNames(names: string[]): Promise<void> {
    await this.verifyText(this.itemNames, names);
  }

  async verifyItemPrices(prices: string[]): Promise<void> {
    await this.verifyCount(this.itemPrices, prices.length);
    await this.verifyText(this.itemPrices, prices);
  }

  async verifyPaymentAndShipping(payment: string, shipping: string): Promise<void> {
    await this.verifyText(this.paymentInfo, payment);
    await this.verifyText(this.shippingInfo, shipping);
  }

  async verifyTotals(itemTotal: string, tax: string, total: string): Promise<void> {
    await this.verifyText(this.subtotalLabel, `Item total: ${itemTotal}`);
    await this.verifyText(this.taxLabel, `Tax: ${tax}`);
    await this.verifyText(this.totalLabel, `Total: ${total}`);
  }
}
