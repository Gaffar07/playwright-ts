// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCT_NAMES_AZ, PRODUCT_PRICES_AZ, SORT } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Six products displayed with name, description, price, image', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    await inventoryPage.verifyProductCount(6);
    await inventoryPage.verifyProductNames(PRODUCT_NAMES_AZ);
    await inventoryPage.verifyProductPrices(PRODUCT_PRICES_AZ);
    await inventoryPage.verifyEveryProductCardComplete();
    await inventoryPage.verifySortedBy(SORT.nameAZ);
  });
});
