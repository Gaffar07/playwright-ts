// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, MESSAGES, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Happy] Back Home after order', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Place an order for Backpack
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.submitCustomerInfo(CUSTOMER);
    await checkoutOverviewPage.verifyLoaded();
    await checkoutOverviewPage.finish();
    await checkoutCompletePage.verifyOrderComplete(MESSAGES.orderComplete);

    // 2. Back Home: list is reset and the cart is empty
    await checkoutCompletePage.backHome();
    await inventoryPage.verifyLoaded();
    await inventoryPage.verifyProductCount(6);
    await inventoryPage.header.verifyCartCount(0);
    await inventoryPage.verifyButtonCounts(6, 0);
  });
});
