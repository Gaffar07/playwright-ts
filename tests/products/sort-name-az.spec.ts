// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCT_NAMES_AZ, SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Sort Name (A to Z)', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Sort Z to A first so A to Z is a real change
    await inventoryPage.sortBy(SORT.nameZA);
    await inventoryPage.verifyText(inventoryPage.itemNames.first(), PRODUCT_NAMES_AZ[PRODUCT_NAMES_AZ.length - 1]);

    // 2. Sort A to Z
    await inventoryPage.sortBy(SORT.nameAZ);
    await inventoryPage.verifySortedBy(SORT.nameAZ);
    await inventoryPage.verifyProductNames(PRODUCT_NAMES_AZ);
  });
});
