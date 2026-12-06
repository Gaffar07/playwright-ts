// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { InventoryPage } from '../../pages/InventoryPage';
import { PRODUCTS } from '../../testData/testData';

const { backpack } = PRODUCTS;

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Add/Remove from product detail page', async ({ loginPage, inventoryPage, productDetailPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Open Backpack and add it from the detail page
    await inventoryPage.openProduct(backpack);
    await productDetailPage.verifyLoaded(backpack);
    await productDetailPage.addToCart();
    await productDetailPage.verifyInCart();
    await productDetailPage.header.verifyCartCount(1);

    // 2. Back on the list it shows as added
    await productDetailPage.backToProducts();
    await inventoryPage.verifyUrl(InventoryPage.url);
    await inventoryPage.verifyVisible(inventoryPage.removeButton(backpack));
    await inventoryPage.header.verifyCartCount(1);

    // 3. Remove it from the detail page
    await inventoryPage.openProduct(backpack);
    await productDetailPage.removeFromCart();
    await productDetailPage.verifyNotInCart();
    await productDetailPage.header.verifyCartCount(0);
  });
});
