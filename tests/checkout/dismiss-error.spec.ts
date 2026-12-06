// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, MESSAGES, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Happy] Dismiss checkout error with X', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Trigger the error
    await checkoutInfoPage.continue();
    await checkoutInfoPage.verifyVisible(checkoutInfoPage.errorMessage);
    await checkoutInfoPage.verifyError(MESSAGES.firstNameRequired);

    // 2. Dismiss it
    await checkoutInfoPage.dismissError();
    await checkoutInfoPage.verifyErrorDismissed();

    // 3. Form still works
    await checkoutInfoPage.fillCustomerInfo(CUSTOMER);
    await checkoutInfoPage.verifyFieldValues(CUSTOMER);
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.verifyLoaded();
  });
});
