// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { InventoryPage } from '../../pages/InventoryPage';
import { PRODUCTS } from '../../testData/testData';

const { backpack } = PRODUCTS;

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Product detail page and Back to products', async ({ loginPage, inventoryPage, productDetailPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Open the Backpack detail page
    await inventoryPage.openProduct(backpack);
    await productDetailPage.verifyLoaded(backpack);
    await productDetailPage.verifyProductDetails(backpack);
    await productDetailPage.verifyVisible(productDetailPage.addToCartButton);

    // 2. Back to products
    await productDetailPage.backToProducts();
    await inventoryPage.verifyUrl(InventoryPage.url);
    await inventoryPage.verifyProductCount(6);
  });
});
