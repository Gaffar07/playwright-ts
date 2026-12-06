import { test as setup, expect } from '../../fixtures';
import { ENV } from '../../config/env';

export const AUTH_FILE = 'tests/auth/user.json';

setup('login once and save the session', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.login(ENV.username, ENV.password);
  await expect(page).toHaveURL(/inventory/);
  await page.context().storageState({ path: AUTH_FILE });
});