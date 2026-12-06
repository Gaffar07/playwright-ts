// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { InventoryPage } from '../../pages/InventoryPage';
import { SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Edge] Sort selection resets after reload', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Sort Price (low to high)
    await inventoryPage.sortBy(SORT.priceLowHigh);
    await inventoryPage.verifySortedBy(SORT.priceLowHigh);
    await inventoryPage.verifyText(inventoryPage.itemPrices.first(), '$7.99');

    // 2. Reload: sort goes back to Name (A to Z)
    await inventoryPage.reloadPage();
    await inventoryPage.verifyUrl(InventoryPage.url);
    await inventoryPage.verifySortedBy(SORT.nameAZ);
    await inventoryPage.verifyText(inventoryPage.itemNames.first(), 'Sauce Labs Backpack');
  });
});
