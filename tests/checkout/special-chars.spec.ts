// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures';
import { MESSAGES, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Edge] Special characters and very long input', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // Fail the test if the script below ever pops a dialog
    const dialogs = inventoryPage.captureDialogs();

    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Enter a script tag, a 300-char name and symbols
    const info = {
      firstName: '<script>alert(1)</script>',
      lastName: 'A'.repeat(300),
      postalCode: '!@#$%^&*()',
    };
    await checkoutInfoPage.fillCustomerInfo(info);
    await checkoutInfoPage.verifyFieldValues(info);

    // 2. Continue and finish the order
    await checkoutInfoPage.continue();
    await checkoutOverviewPage.verifyLoaded();
    await checkoutOverviewPage.verifyItemNames([PRODUCTS.backpack.name]);
    await checkoutOverviewPage.finish();
    await checkoutCompletePage.verifyLoaded();
    await checkoutCompletePage.verifyOrderComplete(MESSAGES.orderComplete);

    expect(dialogs).toEqual([]);
  });
});
