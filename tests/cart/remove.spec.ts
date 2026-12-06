// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Happy] Remove item from cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add two items and open the cart
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItemCount(2);
    await cartPage.header.verifyCartCount(2);

    // 2. Remove Backpack
    await cartPage.removeItem(backpack);
    await cartPage.verifyItemCount(1);
    await cartPage.verifyNotInCart(backpack);
    await cartPage.header.verifyCartCount(1);
    await cartPage.verifyText(cartPage.itemNames, bikeLight.name);
    await cartPage.verifyText(cartPage.itemPrices, bikeLight.price);
    await cartPage.verifyText(cartPage.itemQuantities, '1');

    // 3. Remove Bike Light: cart is empty but still usable
    await cartPage.removeItem(bikeLight);
    await cartPage.verifyItemCount(0);
    await cartPage.header.verifyCartCount(0);
    await cartPage.verifyLoaded();
    await cartPage.verifyVisible(cartPage.continueShoppingButton);
  });
});
