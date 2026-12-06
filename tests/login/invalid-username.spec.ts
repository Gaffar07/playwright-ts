// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { MESSAGES, USERS } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Invalid username', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Enter "bad_user" with the valid password and click Login
    await loginPage.login(USERS.invalid, ENV.password);

    // Stays on the login page with an error
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.credentialsMismatch);
  });
});
