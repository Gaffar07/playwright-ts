// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Edge] Empty cart state', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Open the cart from the header with nothing added
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyLayout();
    await cartPage.verifyEmpty();

    // 2. Open /cart.html directly
    await cartPage.open();
    await cartPage.verifyLoaded();
    await cartPage.verifyLayout();
    await cartPage.verifyEmpty();
  });
});
