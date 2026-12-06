// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Happy] Added items appear with name, price, qty', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack and Bike Light, open the cart
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyLayout();

    // Items with name, price, quantity and description
    await cartPage.verifyItems(backpack, bikeLight);
    await cartPage.verifyItemPrices([backpack.price, bikeLight.price]);
    await cartPage.verifyItemQuantities(['1', '1']);
    await cartPage.verifyAllNotEmpty(cartPage.itemDescriptions);
    await cartPage.header.verifyCartCount(2);
    await cartPage.verifyVisible(cartPage.removeButton(backpack));
    await cartPage.verifyVisible(cartPage.removeButton(bikeLight));
    await cartPage.verifyText(cartPage.continueShoppingButton, 'Continue Shopping');
    await cartPage.verifyText(cartPage.checkoutButton, 'Checkout');
  });
});
