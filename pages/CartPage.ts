import type { Locator, Page } from '@playwright/test';
import { BaseActions } from '../utils/BaseActions';
import { HeaderComponent } from './components/HeaderComponent';
import type { Product } from '../testData/testData';

/** Your Cart page (/cart.html). */
export class CartPage extends BaseActions {
  static readonly path = '/cart.html';
  static readonly url = /\/cart\.html$/;

  readonly header: HeaderComponent;
  readonly cartList: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly itemQuantities: Locator;
  readonly itemDescriptions: Locator;
  readonly quantityLabel: Locator;
  readonly descriptionLabel: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.cartList = this.byTestId('cart-list');
    this.items = this.byTestId('inventory-item');
    this.itemNames = this.byTestId('inventory-item-name');
    this.itemPrices = this.byTestId('inventory-item-price');
    this.itemQuantities = this.byTestId('item-quantity');
    this.itemDescriptions = this.byTestId('inventory-item-desc');
    this.quantityLabel = this.byTestId('cart-quantity-label');
    this.descriptionLabel = this.byTestId('cart-desc-label');
    this.checkoutButton = this.byTestId('checkout');
    this.continueShoppingButton = this.byTestId('continue-shopping');
    this.errorMessage = this.byTestId('error');
  }

  removeButton(product: Product): Locator {
    return this.byTestId(`remove-${product.slug}`);
  }

  async open(): Promise<void> {
    await this.navigateTo(CartPage.path);
  }

  async removeItem(...products: Product[]): Promise<void> {
    for (const product of products) await this.click(this.removeButton(product));
  }

  async openItem(product: Product): Promise<void> {
    await this.click(this.byTestId(`item-${product.id}-title-link`));
  }

  async checkout(): Promise<void> {
    await this.click(this.checkoutButton);
  }

  async continueShopping(): Promise<void> {
    await this.click(this.continueShoppingButton);
  }

  async verifyLoaded(): Promise<void> {
    await this.verifyUrl(CartPage.url);
    await this.verifyVisible(this.checkoutButton);
  }

  async verifyLayout(): Promise<void> {
    await this.header.verifyTitle('Your Cart');
    await this.verifyText(this.quantityLabel, 'QTY');
    await this.verifyText(this.descriptionLabel, 'Description');
    await this.verifyVisible(this.continueShoppingButton);
  }

  async verifyItemCount(count: number): Promise<void> {
    await this.verifyCount(this.items, count);
  }

  async verifyItemNames(names: string[]): Promise<void> {
    await this.verifyText(this.itemNames, names);
  }

  async verifyItemPrices(prices: string[]): Promise<void> {
    await this.verifyText(this.itemPrices, prices);
  }

  async verifyItemQuantities(quantities: string[]): Promise<void> {
    await this.verifyText(this.itemQuantities, quantities);
  }

  /** Cart contains exactly these products, in this order. */
  async verifyItems(...products: Product[]): Promise<void> {
    await this.verifyItemCount(products.length);
    if (products.length) await this.verifyItemNames(products.map((p) => p.name));
  }

  /** Product name no longer appears anywhere on the cart page. */
  async verifyNotInCart(product: Product): Promise<void> {
    await this.verifyNotPresent(this.byText(product.name));
  }

  async verifyEmpty(): Promise<void> {
    await this.verifyItemCount(0);
    await this.header.verifyCartCount(0);
    await this.verifyNotPresent(this.errorMessage);
  }
}
