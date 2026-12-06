// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Sort Price (low to high)', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Sort Price (low to high)
    await inventoryPage.sortBy(SORT.priceLowHigh);
    await inventoryPage.verifySortedBy(SORT.priceLowHigh);
    await inventoryPage.verifyProductPrices(['$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99']);
    await inventoryPage.verifyFirstAndLastProduct('Sauce Labs Onesie', 'Sauce Labs Fleece Jacket');
  });
});
