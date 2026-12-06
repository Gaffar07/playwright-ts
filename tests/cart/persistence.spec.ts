// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';


const { backpack, bikeLight } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Edge] Cart persists across reload and navigation', async ({
    loginPage,
    inventoryPage,
    productDetailPage,
    cartPage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add two items and open the cart
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(backpack, bikeLight);
    await cartPage.header.verifyCartCount(2);

    // 2. Reload the cart
    await cartPage.reloadPage();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(backpack, bikeLight);
    await cartPage.header.verifyCartCount(2);

    // 3. Back on the list both are still added
    await cartPage.continueShopping();
    await inventoryPage.verifyLoaded();
    await inventoryPage.verifyInCart(backpack, bikeLight);
    await inventoryPage.header.verifyCartCount(2);

    // 4. Detail page agrees
    await inventoryPage.openProduct(backpack);
    await productDetailPage.verifyLoaded();
    await productDetailPage.verifyInCart();
    await productDetailPage.header.verifyCartCount(2);

    // 5. Cart still holds both
    await productDetailPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(backpack, bikeLight);
    await cartPage.header.verifyCartCount(2);
  });
});

