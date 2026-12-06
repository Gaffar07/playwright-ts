// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight, onesie } = PRODUCTS;

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
  });

  test('[Happy] Overview totals for Backpack and Bike Light', async ({
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.submitCustomerInfo(CUSTOMER);
    await checkoutOverviewPage.verifyLoaded();

    await checkoutOverviewPage.verifyItemPrices([backpack.price, bikeLight.price]);
    await checkoutOverviewPage.verifyTotals('$39.98', '$3.20', '$43.18');
  });

  test('[Happy] Overview totals for a single Onesie', async ({
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    await inventoryPage.addToCart(onesie);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.submitCustomerInfo(CUSTOMER);
    await checkoutOverviewPage.verifyLoaded();

    await checkoutOverviewPage.verifyItemPrices([onesie.price]);
    await checkoutOverviewPage.verifyTotals('$7.99', '$0.64', '$8.63');
  });
});
