// spec: specs/sauce-demo.plan.md
// seed: tests/seed.spec.ts

import { test } from '../../fixtures';
import { InventoryPage } from '../../pages/InventoryPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { PRODUCTS } from '../../testData/testData';

test.describe('Product List and Navigation', { tag: ['@regression', '@products'] }, () => {
  test('[Happy] Burger menu: All Items, About, Close', async ({ loginPage, inventoryPage, header }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();

    // 1. Open the menu: every link is shown
    await header.openMenu();
    await header.verifyMenuOpen();

    // 2. Close the menu
    await header.closeMenu();
    await header.verifyHidden(header.allItemsLink);

    // 3. From a product page, All Items returns to the list
    await inventoryPage.openProduct(PRODUCTS.backpack);
    await header.verifyUrl(ProductDetailPage.url(PRODUCTS.backpack));
    await header.goToAllItems();
    await inventoryPage.verifyUrl(InventoryPage.url);
    await inventoryPage.verifyProductCount(6);

    // 4. About points to saucelabs.com; closing hides the menu
    await header.openMenu();
    await header.verifyAttribute(header.aboutLink, 'href', 'https://saucelabs.com/');
    await header.closeMenu();
    await header.verifyMenuClosed();
  });
});
