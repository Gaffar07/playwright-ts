// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Happy] Continue Shopping returns to inventory', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack and open the cart
    await inventoryPage.addToCart(backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyText(cartPage.itemNames, backpack.name);
    await cartPage.header.verifyCartCount(1);

    // 2. Continue Shopping
    await cartPage.continueShopping();
    await inventoryPage.verifyLoaded();
    await inventoryPage.verifyProductCount(6);
    await inventoryPage.verifyVisible(inventoryPage.removeButton(backpack));
    await inventoryPage.header.verifyCartCount(1);
  });
});
