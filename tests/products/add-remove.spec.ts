// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Add to cart / Remove toggle on list page and badge count', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack
    await inventoryPage.addToCart(backpack);
    await inventoryPage.verifyInCart(backpack);
    await inventoryPage.header.verifyCartCount(1);

    // 2. Add Bike Light
    await inventoryPage.addToCart(bikeLight);
    await inventoryPage.verifyInCart(bikeLight);
    await inventoryPage.header.verifyCartCount(2);

    // 3. Remove Backpack
    await inventoryPage.removeFromCart(backpack);
    await inventoryPage.verifyNotInCart(backpack);
    await inventoryPage.header.verifyCartCount(1);

    // 4. Remove Bike Light
    await inventoryPage.removeFromCart(bikeLight);
    await inventoryPage.verifyNotInCart(bikeLight);
    await inventoryPage.header.verifyCartCount(0);
  });
});
