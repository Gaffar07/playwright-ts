// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Empty password', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Enter a valid username, leave password empty, click Login
    await loginPage.login(ENV.username);

    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.passwordRequired);
  });
});
