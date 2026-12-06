# Sauce Demo Test Plan

## Application Overview

Test plan for Sauce Demo (https://www.saucedemo.com), a demo e-commerce app: Login, Product list/detail, Cart, Checkout (3 steps). All behaviour and exact messages below were verified live on 2026-10-31. Credentials: standard_user / secret_sauce (all users share the password). Tax is 8% of item total. Locators: login #user-name, #password, #login-button, [data-test=error], [data-test=error-button]; checkout #first-name, #last-name, #postal-code, #continue; item names [data-test=inventory-item-name]. Every scenario assumes a fresh browser context (not logged in, empty cart) unless the Seed is stated; scenarios marked "Seed: tests/seed.spec.ts" start from the logged-in inventory page produced by the seed. Labels: [Happy], [Negative], [Edge]. NOTE: this build differs from classic Sauce Demo: burger menu has a "Dynamic Catalog" submenu, the checkout-complete page has a "Generate PDF order" button, and the cart/checkout pages use button roles rather than links.

## Test Scenarios

### 1. Login and Session

**Seed:** `tests/seed.spec.ts`

#### 1.1. [Happy] Login with standard_user

**File:** `tests/login/login-happy.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/ (no login). Verify the accepted usernames list and 'Password for all users: secret_sauce' are shown.
    - expect: Login page shows Username, Password fields and Login button
  2. Enter standard_user / secret_sauce and click Login
    - expect: URL becomes /inventory.html
    - expect: Title 'Products' shown with 6 products
    - expect: Cart badge is empty

#### 1.2. [Negative] Invalid username

**File:** `tests/login/invalid-username.spec.ts`

**Steps:**
  1. Enter 'bad_user' / secret_sauce and click Login
    - expect: Stays on /
    - expect: Error: 'Epic sadface: Username and password do not match any user in this service'

#### 1.3. [Negative] Invalid password

**File:** `tests/login/invalid-password.spec.ts`

**Steps:**
  1. Enter standard_user / wrong_pw and click Login
    - expect: Stays on /
    - expect: Error: 'Epic sadface: Username and password do not match any user in this service'

#### 1.4. [Negative] Empty username

**File:** `tests/login/empty-username.spec.ts`

**Steps:**
  1. Leave username empty, enter secret_sauce, click Login
    - expect: Error: 'Epic sadface: Username is required'

#### 1.5. [Negative] Empty password

**File:** `tests/login/empty-password.spec.ts`

**Steps:**
  1. Enter standard_user, leave password empty, click Login
    - expect: Error: 'Epic sadface: Password is required'

#### 1.6. [Negative] Both fields empty

**File:** `tests/login/both-empty.spec.ts`

**Steps:**
  1. Click Login with both fields empty
    - expect: Error: 'Epic sadface: Username is required' (username error takes precedence)

#### 1.7. [Negative] locked_out_user

**File:** `tests/login/locked-out.spec.ts`

**Steps:**
  1. Enter locked_out_user / secret_sauce and click Login
    - expect: Stays on /
    - expect: Error: 'Epic sadface: Sorry, this user has been locked out.'

#### 1.8. [Edge] Username is case sensitive

**File:** `tests/login/case-sensitive.spec.ts`

**Steps:**
  1. Enter 'Standard_User' / secret_sauce and click Login
    - expect: Login rejected with 'Epic sadface: Username and password do not match any user in this service'

#### 1.9. [Happy] Dismiss error message with X button

**File:** `tests/login/dismiss-error.spec.ts`

**Steps:**
  1. Click Login with empty fields to trigger the error
    - expect: Error banner visible
  2. Click the X (error-button) in the banner
    - expect: Banner is removed from the DOM (count 0); fields remain usable

#### 1.10. [Negative] Direct access to /inventory.html while logged out

**File:** `tests/login/direct-inventory.spec.ts`

**Steps:**
  1. Navigate directly to https://www.saucedemo.com/inventory.html in a fresh context
    - expect: User is shown the login page (URL may remain /inventory.html) with error "Epic sadface: You can only access '/inventory.html' when you are logged in."
    - expect: No products are shown

#### 1.11. [Negative] Direct access to /cart.html while logged out

**File:** `tests/login/direct-cart.spec.ts`

**Steps:**
  1. Navigate directly to /cart.html in a fresh context
    - expect: Redirected to / (login page); cart content not shown

#### 1.12. [Happy] Logout via burger menu

**File:** `tests/login/logout.spec.ts`

**Steps:**
  1. Login as standard_user, click Open Menu, click Logout
    - expect: URL is / and login form is shown with empty fields
  2. Navigate directly to /inventory.html
    - expect: Access-denied error shown; session ended

#### 1.13. [Edge] problem_user shows broken images

**File:** `tests/login/problem-user.spec.ts`

**Steps:**
  1. Login as problem_user / secret_sauce
    - expect: Login succeeds to /inventory.html
    - expect: Product images all use the same placeholder (sl-404 image) instead of the real product images (observed)

#### 1.14. [Edge] performance_glitch_user slow login

**File:** `tests/login/performance-glitch-user.spec.ts`

**Steps:**
  1. Login as performance_glitch_user / secret_sauce and measure time to reach /inventory.html
    - expect: Login succeeds but is noticeably slow (about 5-7 s observed vs ~1.5 s for others); use extended timeout
    - expect: 6 products shown with normal prices

#### 1.15. [Edge] error_user login and listing

**File:** `tests/login/error-user.spec.ts`

**Steps:**
  1. Login as error_user / secret_sauce
    - expect: Login succeeds; inventory renders 6 products with correct images and prices (errors may appear on later actions like add/remove or checkout)

#### 1.16. [Edge] visual_user shows altered visuals/prices

**File:** `tests/login/visual-user.spec.ts`

**Steps:**
  1. Login as visual_user / secret_sauce
    - expect: Login succeeds
    - expect: Prices differ from standard (observed $98.7, $13.18, $99.73, $91.21, $97.39, $28.92 - random per load)
    - expect: First product image is the 404 placeholder (observed)

### 2. Product List and Navigation

**Seed:** `tests/seed.spec.ts`

#### 2.1. [Happy] Six products displayed with name, description, price, image

**File:** `tests/products/display.spec.ts`

**Steps:**
  1. From the seed inventory page count products
    - expect: 6 items: Sauce Labs Backpack $29.99, Bike Light $9.99, Bolt T-Shirt $15.99, Fleece Jacket $49.99, Onesie $7.99, Test.allTheThings() T-Shirt (Red) $15.99
    - expect: Each has image, description and an 'Add to cart' button
    - expect: Default sort is Name (A to Z)

#### 2.2. [Happy] Sort Name (Z to A)

**File:** `tests/products/sort-name-za.spec.ts`

**Steps:**
  1. Select 'Name (Z to A)'
    - expect: Order: Test.allTheThings() T-Shirt (Red), Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack

#### 2.3. [Happy] Sort Name (A to Z)

**File:** `tests/products/sort-name-az.spec.ts`

**Steps:**
  1. Select 'Name (Z to A)' then 'Name (A to Z)'
    - expect: Order: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red)

#### 2.4. [Happy] Sort Price (low to high)

**File:** `tests/products/sort-price-lh.spec.ts`

**Steps:**
  1. Select 'Price (low to high)'
    - expect: Prices: $7.99, $9.99, $15.99, $15.99, $29.99, $49.99

#### 2.5. [Happy] Sort Price (high to low)

**File:** `tests/products/sort-price-hl.spec.ts`

**Steps:**
  1. Select 'Price (high to low)'
    - expect: Prices: $49.99, $29.99, $15.99, $15.99, $9.99, $7.99

#### 2.6. [Edge] Sort selection resets after reload

**File:** `tests/products/sort-reload.spec.ts`

**Steps:**
  1. Select 'Price (low to high)' then reload the page
    - expect: Sort reverts to Name (A to Z) (observed behaviour; not persisted)

#### 2.7. [Happy] Product detail page and Back to products

**File:** `tests/products/detail.spec.ts`

**Steps:**
  1. Click the 'Sauce Labs Backpack' name
    - expect: URL /inventory-item.html?id=4
    - expect: Detail shows name, description, $29.99, image, 'Add to cart' and 'Back to products'
  2. Click 'Back to products'
    - expect: Returns to /inventory.html with 6 products

#### 2.8. [Happy] Add to cart / Remove toggle on list page and badge count

**File:** `tests/products/add-remove.spec.ts`

**Steps:**
  1. Click 'Add to cart' on Backpack
    - expect: Button becomes 'Remove'; badge shows 1
  2. Add Bike Light
    - expect: Badge 2
  3. Click Remove on Backpack
    - expect: Button reverts to 'Add to cart'; badge 1
  4. Remove Bike Light
    - expect: Badge disappears (cart 'empty')

#### 2.9. [Happy] Add/Remove from product detail page

**File:** `tests/products/detail-add-remove.spec.ts`

**Steps:**
  1. Open Backpack detail, click Add to cart
    - expect: Button becomes Remove; badge 1
  2. Click Back to products
    - expect: Backpack shows Remove on list; badge 1
  3. Open detail again and click Remove
    - expect: Button returns to Add to cart; badge empty

#### 2.10. [Edge] Add all six products

**File:** `tests/products/add-all.spec.ts`

**Steps:**
  1. Click Add to cart on all 6 products
    - expect: Badge 6; all buttons show Remove

#### 2.11. [Happy] Burger menu: All Items, About, Close

**File:** `tests/products/burger-menu.spec.ts`

**Steps:**
  1. Open menu
    - expect: Items: All Items, Dynamic Catalog, About, Logout, Reset App State, plus Close Menu
  2. Open a product detail, open menu and click All Items
    - expect: Navigates to /inventory.html
  3. Verify About link href
    - expect: Link points to https://saucelabs.com/
  4. Click Close Menu
    - expect: Menu closes

#### 2.12. [Edge] Reset App State clears cart badge and cart contents

**File:** `tests/products/reset-app-state.spec.ts`

**Steps:**
  1. Add Backpack, open menu, click Reset App State
    - expect: Cart badge becomes empty and /cart.html lists 0 items
  2. Edge: on the inventory page, add the Onesie then Reset App State without reloading
    - expect: Observed: badge clears but the Onesie button still shows 'Remove' until page reload (UI inconsistency / known bug)

#### 2.13. [Happy] Dynamic Catalog submenu

**File:** `tests/products/dynamic-catalog.spec.ts`

**Steps:**
  1. Open menu and click 'Dynamic Catalog'
    - expect: Submenu expands showing Lazy Load, Spinner, Slider
  2. Click Lazy Load
    - expect: Navigates to /dynamic-catalog-lazy-load.html listing products (some with '(XS)' suffix)

### 3. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 3.1. [Happy] Added items appear with name, price, qty

**File:** `tests/cart/items-display.spec.ts`

**Steps:**
  1. Add Backpack and Bike Light, click cart icon
    - expect: URL /cart.html, title 'Your Cart', headers QTY/Description
    - expect: Backpack qty 1 $29.99; Bike Light qty 1 $9.99; descriptions shown; badge 2
    - expect: Buttons Remove, Continue Shopping, Checkout present

#### 3.2. [Happy] Remove item from cart

**File:** `tests/cart/remove.spec.ts`

**Steps:**
  1. Add two items, open cart, click Remove on first
    - expect: Item disappears; badge 1; remaining item intact
  2. Remove the last item
    - expect: Cart list empty; badge gone

#### 3.3. [Happy] Continue Shopping returns to inventory

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. Add item, open cart, click Continue Shopping
    - expect: URL /inventory.html; added item still shows Remove; badge unchanged

#### 3.4. [Edge] Empty cart state

**File:** `tests/cart/empty.spec.ts`

**Steps:**
  1. Open /cart.html with no items
    - expect: Only headers, Continue Shopping and Checkout shown; no badge; no error

#### 3.5. [Edge] Cart persists across reload and navigation

**File:** `tests/cart/persistence.spec.ts`

**Steps:**
  1. Add 2 items, open cart, reload
    - expect: Both items and badge 2 still present
  2. Navigate to inventory, detail page, and back to cart
    - expect: Cart unchanged

#### 3.6. [Edge] Cart is cleared after logout/login or fresh session

**File:** `tests/cart/after-logout.spec.ts`

**Steps:**
  1. Add item, logout via menu, login again
    - expect: Record observed behaviour of badge/buttons (cart state is stored client-side; verify whether it persists) and assert consistent with it

#### 3.7. [Edge] Cart badge matches items across mixed add paths

**File:** `tests/cart/badge-mixed.spec.ts`

**Steps:**
  1. Add one item from list, one from detail page, remove one from the cart page
    - expect: Badge always equals number of items in cart

#### 3.8. [Edge] Cart page items link to detail

**File:** `tests/cart/item-link.spec.ts`

**Steps:**
  1. Click an item name in cart
    - expect: Opens that product's detail page; Back to products leads to inventory

### 4. Checkout

**Seed:** `tests/seed.spec.ts`

#### 4.1. [Happy] Complete checkout end to end

**File:** `tests/checkout/happy-path.spec.ts`

**Steps:**
  1. Add Backpack and Bike Light, open cart, click Checkout
    - expect: URL /checkout-step-one.html, title 'Checkout: Your Information', fields First Name, Last Name, Zip/Postal Code
  2. Fill John / Doe / 12345, click Continue
    - expect: URL /checkout-step-two.html 'Checkout: Overview' listing both items; Payment 'SauceCard #31337'; Shipping 'Free Pony Express Delivery!'
  3. Click Finish
    - expect: URL /checkout-complete.html, 'Checkout: Complete!', 'Thank you for your order!', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!', Back Home and Generate PDF order buttons; badge empty

#### 4.2. [Happy] Overview totals calculation

**File:** `tests/checkout/totals.spec.ts`

**Steps:**
  1. Add Backpack ($29.99) and Bike Light ($9.99), go to overview
    - expect: Item total: $39.98; Tax: $3.20 (8%); Total: $43.18
  2. Repeat with a single Onesie ($7.99)
    - expect: Item total $7.99; Tax $0.64; Total $8.63

#### 4.3. [Happy] Back Home after order

**File:** `tests/checkout/back-home.spec.ts`

**Steps:**
  1. Complete an order and click Back Home
    - expect: URL /inventory.html; badge empty; all buttons show 'Add to cart'

#### 4.4. [Happy] Cancel at step one

**File:** `tests/checkout/cancel-step1.spec.ts`

**Steps:**
  1. Add item, go to checkout step one, click Cancel
    - expect: Returns to /cart.html with item still present

#### 4.5. [Happy] Cancel at step two

**File:** `tests/checkout/cancel-step2.spec.ts`

**Steps:**
  1. Reach overview and click Cancel
    - expect: Returns to /inventory.html (not the cart); cart items retained, badge unchanged

#### 4.6. [Negative] Empty First Name

**File:** `tests/checkout/empty-first-name.spec.ts`

**Steps:**
  1. Leave First Name empty, fill Last Name and Postal Code, click Continue
    - expect: Stays on step one; 'Error: First Name is required'

#### 4.7. [Negative] Empty Last Name

**File:** `tests/checkout/empty-last-name.spec.ts`

**Steps:**
  1. Fill First Name and Postal Code, leave Last Name empty, click Continue
    - expect: 'Error: Last Name is required'

#### 4.8. [Negative] Empty Postal Code

**File:** `tests/checkout/empty-postal.spec.ts`

**Steps:**
  1. Fill First and Last Name, leave Postal Code empty, click Continue
    - expect: 'Error: Postal Code is required'

#### 4.9. [Negative] All fields empty

**File:** `tests/checkout/all-empty.spec.ts`

**Steps:**
  1. Click Continue with all fields empty
    - expect: 'Error: First Name is required' (first missing field reported)

#### 4.10. [Happy] Dismiss checkout error with X

**File:** `tests/checkout/dismiss-error.spec.ts`

**Steps:**
  1. Trigger an error and click the X on the banner
    - expect: Banner removed; form still editable

#### 4.11. [Edge] Whitespace-only input is accepted

**File:** `tests/checkout/whitespace.spec.ts`

**Steps:**
  1. Enter a single space in each of the three fields and click Continue
    - expect: Observed: NO validation error; proceeds to /checkout-step-two.html (possible defect; document and assert current behaviour or flag as bug)

#### 4.12. [Edge] Special characters and very long input

**File:** `tests/checkout/special-chars.spec.ts`

**Steps:**
  1. Enter First '<script>alert(1)</script>', Last 300 x 'A', Postal '!@#$%^&*()' and Continue
    - expect: Observed: accepted, reaches overview; no script executed/no dialog; Finish completes the order

#### 4.13. [Edge] Checkout with empty cart

**File:** `tests/checkout/empty-cart.spec.ts`

**Steps:**
  1. With empty cart open /cart.html and click Checkout, fill valid info, Continue
    - expect: Observed: allowed; overview shows no items with Item total $0, Tax $0.00, Total $0.00 and Finish is available (possible defect)

#### 4.14. [Negative] Direct URL access to checkout pages

**File:** `tests/checkout/direct-access.spec.ts`

**Steps:**
  1. Logged in with empty cart, navigate directly to /checkout-step-two.html and /checkout-complete.html
    - expect: Observed: both pages render without enforcing the flow (overview with $0 totals; 'Thank you for your order!')
  2. Logged out, navigate to /checkout-step-one.html
    - expect: Redirected to login with access error

#### 4.15. [Edge] Checkout info is not retained after Cancel

**File:** `tests/checkout/cancel-clears.spec.ts`

**Steps:**
  1. Fill step one partially, click Cancel, then Checkout again
    - expect: Fields are empty
