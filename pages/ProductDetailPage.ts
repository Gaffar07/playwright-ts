import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';
import type { Product } from '../testData/testData';

/** Single product page (/inventory-item.html?id=N). */
export class ProductDetailPage extends BaseActions {
  readonly header: HeaderComponent;
  readonly backButton: Locator;
  readonly name: Locator;
  readonly description: Locator;
  readonly price: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.backButton = this.byTestId('back-to-products');
    this.name = this.byTestId('inventory-item-name');
    this.description = this.byTestId('inventory-item-desc');
    this.price = this.byTestId('inventory-item-price');
    this.addToCartButton = this.byTestId('add-to-cart');
    this.removeButton = this.byTestId('remove');
  }

  static url(product: Product): RegExp {
    return new RegExp(`/inventory-item\\.html\\?id=${product.id}$`);
  }

  image(product: Product): Locator {
    return this.byTestId(`item-${product.slug}-img`);
  }

  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }

  async removeFromCart(): Promise<void> {
    await this.click(this.removeButton);
  }

  async backToProducts(): Promise<void> {
    await this.click(this.backButton);
  }

  async verifyLoaded(product?: Product): Promise<void> {
    await this.verifyVisible(this.backButton);
    if (product) await this.verifyUrl(ProductDetailPage.url(product));
  }

  async verifyProductDetails(product: Product): Promise<void> {
    await this.verifyText(this.name, product.name);
    await this.verifyNotEmpty(this.description);
    await this.verifyText(this.price, product.price);
    await this.verifyVisible(this.image(product));
  }

  async verifyInCart(): Promise<void> {
    await this.verifyText(this.removeButton, 'Remove');
  }

  async verifyNotInCart(): Promise<void> {
    await this.verifyText(this.addToCartButton, 'Add to cart');
  }
}
