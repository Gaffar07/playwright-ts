// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CUSTOMER, MESSAGES, PRODUCTS } from '../../testData/testData';

const { backpack, bikeLight } = PRODUCTS;

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Happy] Complete checkout end to end', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Add Backpack and Bike Light, open the cart, click Checkout
    await inventoryPage.addToCart(backpack, bikeLight);
    await inventoryPage.header.verifyCartCount(2);
    await inventoryPage.header.openCart();
    await cartPage.verifyLoaded();
    await cartPage.checkout();
    await checkoutInfoPage.verifyLoaded();
    await checkoutInfoPage.verifyFormVisible();

    // 2. Fill customer info, click Continue
    await checkoutInfoPage.submitCustomerInfo(CUSTOMER);
    await checkoutOverviewPage.verifyLoaded();
    await checkoutOverviewPage.header.verifyTitle('Checkout: Overview');
    await checkoutOverviewPage.verifyItemNames([backpack.name, bikeLight.name]);
    await checkoutOverviewPage.verifyPaymentAndShipping('SauceCard #31337', 'Free Pony Express Delivery!');

    // 3. Click Finish
    await checkoutOverviewPage.finish();
    await checkoutCompletePage.verifyLoaded();
    await checkoutCompletePage.header.verifyTitle('Checkout: Complete!');
    await checkoutCompletePage.verifyOrderComplete(MESSAGES.orderComplete, MESSAGES.orderDispatched);
    await checkoutCompletePage.verifyVisible(checkoutCompletePage.backHomeButton);
    await checkoutCompletePage.verifyVisible(checkoutCompletePage.downloadPdfButton);
    await checkoutCompletePage.header.verifyCartCount(0);
  });
});
