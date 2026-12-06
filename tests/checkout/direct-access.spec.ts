// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { MESSAGES } from '../../testData/testData';

test.describe('Checkout', { tag: ['@regression', '@checkout'] }, () => {
  test('[Negative] Logged-out direct access to checkout step one redirects to login', async ({
    loginPage,
    checkoutInfoPage,
  }) => {
    await checkoutInfoPage.open();

    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.loginRequired('/checkout-step-one.html'));
    await checkoutInfoPage.verifyNotPresent(checkoutInfoPage.firstNameInput);
  });

  test('[Negative] Direct access to checkout overview without going through the flow is blocked', async ({
    loginPage,
    inventoryPage,
    checkoutOverviewPage,
  }) => {
    // Known app bug: the overview opens without going through step one.
    test.fail();

    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    await checkoutOverviewPage.open();
    await checkoutOverviewPage.header.verifyVisible(checkoutOverviewPage.header.cartLink);
    await checkoutOverviewPage.verifyUrlNot(CheckoutOverviewPage.url);
    await checkoutOverviewPage.verifyNotPresent(checkoutOverviewPage.finishButton);
  });

  test('[Negative] Direct access to checkout complete without placing an order is blocked', async ({
    loginPage,
    inventoryPage,
    checkoutCompletePage,
  }) => {
    // Known app bug: the complete page opens without an order.
    test.fail();

    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    await checkoutCompletePage.open();
    await checkoutCompletePage.header.verifyVisible(checkoutCompletePage.header.cartLink);
    await checkoutCompletePage.verifyUrlNot(CheckoutCompletePage.url);
    await checkoutCompletePage.verifyNotPresent(checkoutCompletePage.completeHeader);
  });
});
