// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCT_NAMES_AZ, SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Sort Name (Z to A)', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Sort Z to A
    await inventoryPage.sortBy(SORT.nameZA);
    await inventoryPage.verifySortedBy(SORT.nameZA);
    await inventoryPage.verifyProductNames([...PRODUCT_NAMES_AZ].reverse());
  });
});
