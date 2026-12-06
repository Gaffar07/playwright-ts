// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Edge] Cart badge matches items across mixed add paths', async ({
    loginPage,
    inventoryPage,
    productDetailPage,
    cartPage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack from the list
    await inventoryPage.addToCart(backpack);
    await inventoryPage.header.verifyCartCount(1);

    // 2. Add Bike Light from its detail page
    await inventoryPage.openProduct(bikeLight);
    await productDetailPage.verifyLoaded();
    await productDetailPage.verifyText(productDetailPage.name, bikeLight.name);
    await productDetailPage.addToCart();
    await productDetailPage.header.verifyCartCount(2);

    // 3. Cart shows both
    await productDetailPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(backpack, bikeLight);
    await cartPage.header.verifyCartCount(2);

    // 4. Remove Backpack in the cart
    await cartPage.removeItem(backpack);
    await cartPage.verifyItems(bikeLight);
    await cartPage.header.verifyCartCount(1);
  });
});
