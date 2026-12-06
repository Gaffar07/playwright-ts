// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, PRODUCTS } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Edge] Checkout info is not retained after Cancel', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();

    // 1. Start checkout, type first and last name, then Cancel
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.fillCustomerInfo({ firstName: CUSTOMER.firstName, lastName: CUSTOMER.lastName });
    await checkoutInfoPage.cancel();
    await cartPage.verifyLoaded();

    // 2. Start checkout again: the form is empty
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.verifyFieldValues({ firstName: '', lastName: '', postalCode: '' });
  });
});
