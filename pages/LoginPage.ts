import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { ENV } from '../config/env';

export class LoginPage extends BaseActions {
  static readonly url = /\/$/;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;
  readonly acceptedUsernamesHeading: Locator;
  readonly credentialsInfo: Locator;
  readonly passwordInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.byTestId('username');
    this.passwordInput = this.byTestId('password');
    this.loginButton = this.byTestId('login-button');
    this.errorMessage = this.byTestId('error');
    this.errorCloseButton = this.byTestId('error-button');
    this.acceptedUsernamesHeading = this.byRole('heading', 'Accepted usernames are:');
    this.credentialsInfo = this.byTestId('login-credentials');
    this.passwordInfo = this.byTestId('login-password');
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async enterUsername(username: string): Promise<void> {
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async clickLogin(): Promise<void> {
    await this.click(this.loginButton);
  }

  /** Fills only the fields that are given, then clicks Login. */
  async login(username?: string, password?: string): Promise<void> {
    if (username !== undefined) await this.enterUsername(username);
    if (password !== undefined) await this.enterPassword(password);
    await this.clickLogin();
  }

  /** Opens the app and logs in with the credentials of the selected environment. */
  async loginAsValidUser(): Promise<void> {
    await this.open();
    await this.login(ENV.username, ENV.password);
  }

  async dismissError(): Promise<void> {
    await this.click(this.errorCloseButton);
  }

  async verifyOnLoginPage(): Promise<void> {
    await this.verifyUrl(LoginPage.url);
    await this.verifyVisible(this.usernameInput);
    await this.verifyVisible(this.passwordInput);
    await this.verifyVisible(this.loginButton);
  }

  async verifyError(message: string): Promise<void> {
    await this.verifyText(this.errorMessage, message);
  }

  async verifyErrorDismissed(): Promise<void> {
    await this.verifyNotPresent(this.errorMessage);
    await this.verifyNotPresent(this.errorCloseButton);
  }

  async verifyFieldValues(username: string, password: string): Promise<void> {
    await this.verifyValue(this.usernameInput, username);
    await this.verifyValue(this.passwordInput, password);
  }

  async verifyCredentialHints(username: string, password: string): Promise<void> {
    await this.verifyVisible(this.acceptedUsernamesHeading);
    await this.verifyContainsText(this.credentialsInfo, username);
    await this.verifyContainsText(this.passwordInfo, 'Password for all users:');
    await this.verifyContainsText(this.passwordInfo, password);
  }
}
