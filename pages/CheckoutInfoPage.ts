import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';

export interface CustomerInfo {
  firstName?: string;
  lastName?: string;
  postalCode?: string;
}

/** Checkout step one: Your Information (/checkout-step-one.html). */
export class CheckoutInfoPage extends BaseActions {
  static readonly path = '/checkout-step-one.html';
  static readonly url = /\/checkout-step-one\.html$/;

  readonly header: HeaderComponent;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.firstNameInput = this.byTestId('firstName');
    this.lastNameInput = this.byTestId('lastName');
    this.postalCodeInput = this.byTestId('postalCode');
    this.continueButton = this.byTestId('continue');
    this.cancelButton = this.byTestId('cancel');
    this.errorMessage = this.byTestId('error');
    this.errorCloseButton = this.byTestId('error-button');
  }

  async open(): Promise<void> {
    await this.navigateTo(CheckoutInfoPage.path);
  }

  /** Fills only the fields that are given. */
  async fillCustomerInfo(info: CustomerInfo): Promise<void> {
    if (info.firstName !== undefined) await this.fill(this.firstNameInput, info.firstName);
    if (info.lastName !== undefined) await this.fill(this.lastNameInput, info.lastName);
    if (info.postalCode !== undefined) await this.fill(this.postalCodeInput, info.postalCode);
  }

  async continue(): Promise<void> {
    await this.click(this.continueButton);
  }

  async cancel(): Promise<void> {
    await this.click(this.cancelButton);
  }

  async submitCustomerInfo(info: CustomerInfo): Promise<void> {
    await this.fillCustomerInfo(info);
    await this.continue();
  }

  async dismissError(): Promise<void> {
    await this.click(this.errorCloseButton);
  }

  async verifyLoaded(): Promise<void> {
    await this.verifyVisible(this.firstNameInput);
    await this.verifyUrl(CheckoutInfoPage.url);
  }

  async verifyFormVisible(): Promise<void> {
    await this.header.verifyTitle('Checkout: Your Information');
    await this.verifyVisible(this.lastNameInput);
    await this.verifyVisible(this.postalCodeInput);
  }

  async verifyError(message: string): Promise<void> {
    await this.verifyText(this.errorMessage, message);
  }

  async verifyErrorDismissed(): Promise<void> {
    await this.verifyNotPresent(this.errorMessage);
    await this.verifyNotPresent(this.errorCloseButton);
  }

  async verifyFieldValues(info: Required<CustomerInfo>): Promise<void> {
    await this.verifyValue(this.firstNameInput, info.firstName);
    await this.verifyValue(this.lastNameInput, info.lastName);
    await this.verifyValue(this.postalCodeInput, info.postalCode);
  }

  /** Still on step one: did not move on to the overview. */
  async verifyBlocked(): Promise<void> {
    await this.verifyUrl(CheckoutInfoPage.url);
    await this.verifyNotPresent(this.byTestId('finish'));
  }
}
