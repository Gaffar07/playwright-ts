// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
  });

  test('[Edge] Reset App State clears cart badge and cart contents', async ({ inventoryPage, cartPage }) => {
    // 1. Add Backpack
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.verifyCartCount(1);

    // 2. Reset App State from the menu
    await inventoryPage.header.resetAppState();
    await inventoryPage.header.verifyCartCount(0);

    // 3. Cart is empty
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItemCount(0);
  });

  test('[Edge] Reset App State resets item buttons to Add to cart', async ({ inventoryPage }) => {
    // Known app bug: buttons keep showing "Remove" after reset.
    test.fail();

    await inventoryPage.addToCart(PRODUCTS.onesie);
    await inventoryPage.header.verifyCartCount(1);
    await inventoryPage.verifyInCart(PRODUCTS.onesie);

    await inventoryPage.header.resetAppState();
    await inventoryPage.header.verifyCartCount(0);
    await inventoryPage.verifyNotInCart(PRODUCTS.onesie);
  });
});
