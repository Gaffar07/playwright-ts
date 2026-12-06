// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Edge] Add all six products', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.verifyCount(inventoryPage.addToCartButtons, 6);

    // 1. Click every "Add to cart" button one by one
    for (let remaining = 6; remaining > 0; remaining--) {
      await inventoryPage.addFirstAvailableToCart();
      await inventoryPage.verifyCount(inventoryPage.addToCartButtons, remaining - 1);
    }

    await inventoryPage.header.verifyCartCount(6);
    await inventoryPage.verifyButtonCounts(0, 6);
  });
});
