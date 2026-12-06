// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Happy] Dismiss error message with X button', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Click Login with empty fields to trigger the error
    await loginPage.clickLogin();
    await loginPage.verifyVisible(loginPage.errorMessage);
    await loginPage.verifyContainsText(loginPage.errorMessage, MESSAGES.usernameRequired);

    // 2. Click the X in the error banner
    await loginPage.dismissError();
    await loginPage.verifyErrorDismissed();

    // Fields remain usable
    await loginPage.verifyVisible(loginPage.usernameInput);
    await loginPage.verifyVisible(loginPage.passwordInput);
    await loginPage.enterUsername(ENV.username);
    await loginPage.enterPassword(ENV.password);
    await loginPage.verifyFieldValues(ENV.username, ENV.password);
  });
});
