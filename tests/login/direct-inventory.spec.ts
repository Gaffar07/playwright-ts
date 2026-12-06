// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Direct access to /inventory.html while logged out', async ({ loginPage, inventoryPage }) => {
    // 1. In a fresh (logged-out) context, navigate directly to /inventory.html
    await inventoryPage.open();

    // Redirected back to the login page with an error, no products shown
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.loginRequired('/inventory.html'));
    await inventoryPage.verifyProductCount(0);
  });
});
