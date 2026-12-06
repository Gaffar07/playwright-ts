// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Edge] Checkout is blocked with an empty cart', async ({ loginPage, inventoryPage, cartPage }) => {
    // Known app bug: Checkout stays enabled with an empty cart.
    test.fail();

    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Open the empty cart
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItemCount(0);
    await cartPage.header.verifyCartCount(0);

    // Checkout should be disabled
    await cartPage.verifyDisabled(cartPage.checkoutButton);
  });
});
