// spec: specs/sauce-demo.plan.md
// seed: tests/seed-logged-out.spec.ts

import { test } from '../../fixtures';
import { MESSAGES } from '../../testData/testData';

test.describe('Login and Session', { tag: ['@regression', '@login'] }, () => {
  test('[Negative] Direct access to /cart.html while logged out', async ({ loginPage, cartPage }) => {
    // 1. In a fresh (logged-out) context, navigate directly to /cart.html
    await cartPage.open();

    // Redirected to the login page with an access-denied error
    await loginPage.verifyOnLoginPage();
    await loginPage.verifyError(MESSAGES.loginRequired('/cart.html'));

    // Cart content not shown
    await cartPage.verifyNotPresent(cartPage.cartList);
    await cartPage.verifyItemCount(0);
  });
});
