// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Happy] Cancel at step two', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.submitCustomerInfo(CUSTOMER);
    await checkoutOverviewPage.verifyLoaded();

    // 1. Cancel on the overview: back to the product list, cart kept
    await checkoutOverviewPage.cancel();
    await inventoryPage.verifyLoaded();
    await inventoryPage.header.verifyCartCount(2);
    await inventoryPage.verifyInCart(backpack, bikeLight);

    // 2. Cart still holds both items
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.verifyItemNames([backpack.name, bikeLight.name]);
  });
});
