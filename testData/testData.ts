/** Static test data shared by the specs. Credentials for the valid user come from env/.env.<ENV>. */

export interface Product {
  name: string;
  /** Used in data-test ids: add-to-cart-<slug>, remove-<slug> */
  slug: string;
  /** Used in item-<id>-title-link and inventory-item.html?id=<id> */
  id: number;
  price: string;
}

export const PRODUCTS = {
  backpack:     { name: 'Sauce Labs Backpack',               slug: 'sauce-labs-backpack',               id: 4, price: '$29.99' },
  bikeLight:    { name: 'Sauce Labs Bike Light',             slug: 'sauce-labs-bike-light',             id: 0, price: '$9.99' },
  boltTShirt:   { name: 'Sauce Labs Bolt T-Shirt',           slug: 'sauce-labs-bolt-t-shirt',           id: 1, price: '$15.99' },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket',          slug: 'sauce-labs-fleece-jacket',          id: 5, price: '$49.99' },
  onesie:       { name: 'Sauce Labs Onesie',                 slug: 'sauce-labs-onesie',                 id: 2, price: '$7.99' },
  redTShirt:    { name: 'Test.allTheThings() T-Shirt (Red)', slug: 'test.allthethings()-t-shirt-(red)', id: 3, price: '$15.99' },
} satisfies Record<string, Product>;

/** Inventory in default (Name A→Z) order. */
export const PRODUCT_NAMES_AZ = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

/** Prices in default (Name A→Z) order. */
export const PRODUCT_PRICES_AZ = ['$29.99', '$9.99', '$15.99', '$49.99', '$7.99', '$15.99'];

export const SORT = {
  nameAZ: 'az',
  nameZA: 'za',
  priceLowHigh: 'lohi',
  priceHighLow: 'hilo',
} as const;

export const USERS = {
  lockedOut: 'locked_out_user',
  invalid: 'bad_user',
  wrongCase: 'Standard_User',
  wrongPassword: 'wrong_pw',
};

export const CUSTOMER = { firstName: 'John', lastName: 'Doe', postalCode: '12345' };

export const MESSAGES = {
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  credentialsMismatch: 'Epic sadface: Username and password do not match any user in this service',
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  loginRequired: (path: string) => `Epic sadface: You can only access '${path}' when you are logged in.`,
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
  orderComplete: 'Thank you for your order!',
  orderDispatched:
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
};
