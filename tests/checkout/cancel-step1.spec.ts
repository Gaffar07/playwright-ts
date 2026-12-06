// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Happy] Cancel at step one', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Cancel on step one: back to the cart, item still there
    await checkoutInfoPage.cancel();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(PRODUCTS.backpack);
    await cartPage.header.verifyCartCount(1);
  });
});
