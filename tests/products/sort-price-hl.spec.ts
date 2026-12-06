// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Sort Price (high to low)', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Sort Price (high to low)
    await inventoryPage.sortBy(SORT.priceHighLow);
    await inventoryPage.verifySortedBy(SORT.priceHighLow);
    await inventoryPage.verifyProductPrices(['$49.99', '$29.99', '$15.99', '$15.99', '$9.99', '$7.99']);
    await inventoryPage.verifyFirstAndLastProduct('Sauce Labs Fleece Jacket', 'Sauce Labs Onesie');
  });
});
