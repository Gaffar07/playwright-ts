import { test } from '../../fixtures';
import { PRODUCTS, CUSTOMER, MESSAGES } from '../../testData/testData';
import { ENV } from '../../config/env';

test.describe('Cart and checkout: every product', () => {
  for (const product of Object.values(PRODUCTS)) {
    test(`[Happy] Buy ${product.name} end to end @cart @checkout`, async ({
      page,
      loginPage,
      inventoryPage,
      header,
      cartPage,
      checkoutInfoPage,
      checkoutOverviewPage,
      checkoutCompletePage,
    }) => {
      // 1. Login

      if (ENV.useStorageState) {
    await page.goto('/inventory.html');        // saved session: just open the products page
  } 
  
  else {
    await loginPage.open();
    await loginPage.login(ENV.username, ENV.password);
  }
      

      // 2. Add the product and check the badge
      await inventoryPage.addToCartButton(product).click();
      await header.verifyCartCount(1);

      // 3. Cart
      await header.openCart();
      await cartPage.verifyLoaded();
      await cartPage.verifyItems(product);
      await cartPage.verifyItemPrices([product.price]);
      await cartPage.checkout();

      // 4. Checkout information
      await checkoutInfoPage.verifyLoaded();
      await checkoutInfoPage.fillCustomerInfo(CUSTOMER);
      await checkoutInfoPage.continue();

      // 5. Overview
      await checkoutOverviewPage.verifyLoaded();
      await checkoutOverviewPage.verifyItemNames([product.name]);
      await checkoutOverviewPage.verifyItemPrices([product.price]);
      await checkoutOverviewPage.finish();

      // 6. Confirmation
      await checkoutCompletePage.verifyOrderComplete(MESSAGES.orderComplete);
    });
  }
});