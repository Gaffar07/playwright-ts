// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Both fields empty', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Click Login with both fields empty
    await loginPage.clickLogin();

    // Stays on the login page; username error takes precedence
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.usernameRequired);
  });
});
