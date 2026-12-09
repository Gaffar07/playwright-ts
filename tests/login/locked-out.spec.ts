// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { MESSAGES, USERS } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] locked_out_user', async ({ loginPage,inventoryPage }) => {
    await loginPage.open();

    // 1. Enter locked_out_user with the valid password and click Login
    await loginPage.login(USERS.lockedOut, ENV.password);

    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.lockedOut);
  });
});
