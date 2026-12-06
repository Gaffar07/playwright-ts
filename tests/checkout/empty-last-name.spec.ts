// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, MESSAGES, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Negative] Empty Last Name', async ({ loginPage, inventoryPage, cartPage, checkoutInfoPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();

    // 1. Fill first name and postal code only, click Continue
    await checkoutInfoPage.submitCustomerInfo({ firstName: CUSTOMER.firstName, postalCode: CUSTOMER.postalCode });

    await checkoutInfoPage.verifyError(MESSAGES.lastNameRequired);
    await checkoutInfoPage.verifyBlocked();
  });
});
