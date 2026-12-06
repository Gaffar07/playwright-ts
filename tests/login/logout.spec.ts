// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Happy] Logout via burger menu', async ({ loginPage, inventoryPage }) => {
    // 1. Log in with the valid user
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 2. Open the burger menu and click Logout
    await inventoryPage.header.logout();
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyFieldValues('', '');

    // 3. Navigate directly to /inventory.html
    await inventoryPage.open();
    await loginPage.verifyError(MESSAGES.loginRequired('/inventory.html'));
    await inventoryPage.verifyProductCount(0);
  });
});
