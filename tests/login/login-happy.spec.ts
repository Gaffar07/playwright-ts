// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { ENV } from '../../config/env';
import { InventoryPage } from '../../pages/InventoryPage';



test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Happy] Login with standard_user', async ({ loginPage, inventoryPage }) => {
    // 1. Open the login page. Verify the accepted usernames list and password hint.
    await loginPage.open();
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyCredentialHints(ENV.username, ENV.password);

    // 2. Log in with the valid user of the selected environment
    await loginPage.login(ENV.username, ENV.password);
    await inventoryPage.verifyUrl(InventoryPage.url);
    await inventoryPage.header.verifyTitle('Products');
    await inventoryPage.verifyProductCount(6);
    await inventoryPage.header.verifyCartCount(0);
  });
});
