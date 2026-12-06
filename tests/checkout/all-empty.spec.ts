// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { MESSAGES, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Negative] All fields empty', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Click Continue with every field empty
    await checkoutInfoPage.continue();

    await checkoutInfoPage.verifyBlocked();
    await checkoutInfoPage.verifyError(MESSAGES.firstNameRequired);
  });
});
