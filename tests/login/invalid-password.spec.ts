// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { InventoryPage } from '../../pages/InventoryPage';
import { MESSAGES, USERS } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Invalid password', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Enter a valid username with a wrong password and click Login
    await loginPage.login(ENV.username, USERS.wrongPassword);

    // Stays on the login page with an error
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyUrlNot(InventoryPage.url);
    await loginPage.verifyError(MESSAGES.credentialsMismatch);
  });
});
