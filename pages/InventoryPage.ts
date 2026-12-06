import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';
import type { Product } from '../testData/testData';

/** Products list page (/inventory.html). */
export class InventoryPage extends BaseActions {
  static readonly path = '/inventory.html';
  static readonly url = /\/inventory\.html$/;

  readonly header: HeaderComponent;
  readonly sortDropdown: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.sortDropdown = this.byTestId('product-sort-container');
    this.items = this.byTestId('inventory-item');
    this.itemNames = this.byTestId('inventory-item-name');
    this.itemPrices = this.byTestId('inventory-item-price');
    this.addToCartButtons = this.byRole('button', 'Add to cart');
    this.removeButtons = this.byRole('button', 'Remove');
  }

  addToCartButton(product: Product): Locator {
    return this.byTestId(`add-to-cart-${product.slug}`);
  }

  removeButton(product: Product): Locator {
    return this.byTestId(`remove-${product.slug}`);
  }

  productLink(product: Product): Locator {
    return this.byTestId(`item-${product.id}-title-link`);
  }

  async open(): Promise<void> {
    await this.navigateTo(InventoryPage.path);
  }

  async addToCart(...products: Product[]): Promise<void> {
    for (const product of products) await this.click(this.addToCartButton(product));
  }

  async removeFromCart(...products: Product[]): Promise<void> {
    for (const product of products) await this.click(this.removeButton(product));
  }

  /** Clicks the first "Add to cart" button on the list. */
  async addFirstAvailableToCart(): Promise<void> {
    await this.click(this.addToCartButtons.first());
  }

  async openProduct(product: Product): Promise<void> {
    await this.click(this.productLink(product));
  }

  async sortBy(option: string): Promise<void> {
    await this.selectOption(this.sortDropdown, option);
  }

  async verifyLoaded(): Promise<void> {
    await this.verifyUrl(InventoryPage.url);
    await this.verifyVisible(this.sortDropdown);
  }

  async verifyProductCount(count: number): Promise<void> {
    await this.verifyCount(this.items, count);
  }

  async verifyProductNames(names: string[]): Promise<void> {
    await this.verifyText(this.itemNames, names);
  }

  async verifyProductPrices(prices: string[]): Promise<void> {
    await this.verifyText(this.itemPrices, prices);
  }

  async verifyFirstAndLastProduct(first: string, last: string): Promise<void> {
    await this.verifyText(this.itemNames.first(), first);
    await this.verifyText(this.itemNames.last(), last);
  }

  async verifySortedBy(option: string): Promise<void> {
    await this.verifyValue(this.sortDropdown, option);
  }

  /** Every product card shows an image, a description and an "Add to cart" button. */
  async verifyEveryProductCardComplete(): Promise<void> {
    for (const item of await this.items.all()) {
      await this.verifyVisible(item.getByRole('img'));
      await this.verifyNotEmpty(item.getByTestId('inventory-item-desc'));
      await this.verifyVisible(item.getByRole('button', { name: 'Add to cart' }));
    }
  }

  async verifyInCart(...products: Product[]): Promise<void> {
    for (const product of products) await this.verifyText(this.removeButton(product), 'Remove');
  }

  async verifyNotInCart(...products: Product[]): Promise<void> {
    for (const product of products) {
      await this.verifyText(this.addToCartButton(product), 'Add to cart');
      await this.verifyNotPresent(this.removeButton(product));
    }
  }

  async verifyButtonCounts(addToCart: number, remove: number): Promise<void> {
    await this.verifyCount(this.addToCartButtons, addToCart);
    await this.verifyCount(this.removeButtons, remove);
  }
}
