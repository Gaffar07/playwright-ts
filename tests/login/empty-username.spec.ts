// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Empty username', async ({ loginPage }) => {
    await loginPage.open();

    // 1. Leave username empty, enter a valid password, click Login
    await loginPage.login(undefined, ENV.password);

    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.usernameRequired);
  });
});
