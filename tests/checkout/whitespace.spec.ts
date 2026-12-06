// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Edge] Whitespace-only input is rejected', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    // Known app bug: whitespace-only values are accepted.
    test.fail();

    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Enter a single space in every field and Continue
    await checkoutInfoPage.submitCustomerInfo({ firstName: ' ', lastName: ' ', postalCode: ' ' });

    await checkoutInfoPage.verifyVisible(checkoutInfoPage.errorMessage);
    await checkoutInfoPage.verifyBlocked();
  });
});
