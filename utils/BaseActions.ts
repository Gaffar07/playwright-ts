import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Utility class with every reusable browser action and verification.
 *
 * All page objects (and components) extend this class, so a page method
 * never talks to Playwright directly — it calls `this.click(...)`,
 * `this.fill(...)`, `this.verifyText(...)` and so on. Change behaviour here
 * (logging, waits, retries) and every page picks it up.
 */
export class BaseActions {
  constructor(protected readonly page: Page) {}

  // ---------------------------------------------------------------- locators

  /** Element by its `data-test` attribute (see testIdAttribute in playwright.config.ts). */
  protected byTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  protected byRole(role: Parameters<Page['getByRole']>[0], name: string): Locator {
    return this.page.getByRole(role, { name });
  }

  protected byText(text: string): Locator {
    return this.page.getByText(text);
  }

  // -------------------------------------------------------------- navigation

  /** Navigate to a path relative to baseURL (from the selected env file). */
  async navigateTo(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
  }

  currentUrl(): string {
    return this.page.url();
  }

  // ----------------------------------------------------------------- actions

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async clear(locator: Locator): Promise<void> {
    await locator.clear();
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
    await locator.selectOption(value);
  }

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }

  async pressKey(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  async getAllTexts(locator: Locator): Promise<string[]> {
    return (await locator.allInnerTexts()).map((t) => t.trim());
  }

  async getValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  async getAttribute(locator: Locator, name: string): Promise<string | null> {
    return locator.getAttribute(name);
  }

  async getCount(locator: Locator): Promise<number> {
    return locator.count();
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async waitForVisible(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Auto-dismiss every JS dialog (alert/confirm/prompt) from now on and
   * return the live list of their messages.
   */
  captureDialogs(): string[] {
    const messages: string[] = [];
    this.page.on('dialog', async (dialog) => {
      messages.push(dialog.message());
      await dialog.dismiss();
    });
    return messages;
  }

  // ------------------------------------------------------------ verifications

  async verifyUrl(url: string | RegExp): Promise<void> {
    await expect(this.page).toHaveURL(url);
  }

  async verifyUrlNot(url: string | RegExp): Promise<void> {
    await expect(this.page).not.toHaveURL(url);
  }

  async verifyVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  async verifyHidden(locator: Locator): Promise<void> {
    await expect(locator).toBeHidden();
  }

  /** Element is not in the DOM at all. */
  async verifyNotPresent(locator: Locator): Promise<void> {
    await expect(locator).toHaveCount(0);
  }

  /** Exact text; pass an array to check every matched element in order. */
  async verifyText(locator: Locator, text: string | RegExp | (string | RegExp)[]): Promise<void> {
    await expect(locator).toHaveText(text);
  }

  async verifyContainsText(locator: Locator, text: string | RegExp): Promise<void> {
    await expect(locator).toContainText(text);
  }

  async verifyValue(locator: Locator, value: string | RegExp): Promise<void> {
    await expect(locator).toHaveValue(value);
  }

  async verifyCount(locator: Locator, count: number): Promise<void> {
    await expect(locator).toHaveCount(count);
  }

  async verifyAttribute(locator: Locator, name: string, value: string | RegExp): Promise<void> {
    await expect(locator).toHaveAttribute(name, value);
  }

  async verifyNotEmpty(locator: Locator): Promise<void> {
    await expect(locator).not.toBeEmpty();
  }

  /** Every element matched by the locator has non-empty text. */
  async verifyAllNotEmpty(locator: Locator): Promise<void> {
    for (const el of await locator.all()) {
      await expect(el).not.toBeEmpty();
    }
  }

  async verifyEnabled(locator: Locator): Promise<void> {
    await expect(locator).toBeEnabled();
  }

  async verifyDisabled(locator: Locator): Promise<void> {
    await expect(locator).toBeDisabled();
  }
}
