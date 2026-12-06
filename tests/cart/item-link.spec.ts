// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack } = PRODUCTS;

test.describe('Shopping Cart', { tag: ['@regression', '@cart'] }, () => {
  test('[Edge] Cart page items link to detail', async ({ loginPage, inventoryPage, productDetailPage, cartPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack and open the cart
    await inventoryPage.addToCart(backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItems(backpack);

    // 2. Click the item name in the cart
    await cartPage.openItem(backpack);
    await productDetailPage.verifyLoaded(backpack);
    await productDetailPage.verifyText(productDetailPage.name, backpack.name);
    await productDetailPage.verifyText(productDetailPage.price, backpack.price);
    await productDetailPage.verifyInCart();
    await productDetailPage.header.verifyCartCount(1);

    // 3. Back to products
    await productDetailPage.backToProducts();
    await inventoryPage.verifyLoaded();
    await inventoryPage.verifyProductCount(6);
    await inventoryPage.header.verifyCartCount(1);
  });
});
