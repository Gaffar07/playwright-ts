
# UI Elements

## Application
- Name: ACME Demo Application
- Environment: QA
- Module: User Authentication / Login
- Page URL: https://acme-test.uipath.com/login

## Locator Usage Rules
- Use only locators documented in this file.
- Preserve locator types, selectors, roles, and accessible names.
- Do not invent, silently replace, or guess locators.
- Treat unverified locators as candidates, not confirmed locators.
- If a required locator is missing, report it explicitly.

## 1. Email Input
- Element: Email textbox
- Locator Type: CSS
- Locator Value: #email
- Purpose: Enter the username or email address
- Verification Status: Not independently verified

## 2. Password Input
- Element: Password textbox
- Locator Type: CSS
- Locator Value: #password
- Purpose: Enter the password
- Verification Status: Not independently verified

## 3. Login Button
- Element: Login button
- Locator Type: Role
- Locator Value: button[name="Login"]
- Role: button
- Accessible Name: Login
- Purpose: Submit the login form
- Verification Status: Not independently verified

## 4. Invalid Login Error
- Element: Invalid login error message
- Locator Type: CSS
- Locator Value: .invalid-feedback
- Expected Message: These credentials do not match our records
- Message note: no trailing period (confirmed by the application owner)
- Purpose: Verify the error displayed for invalid credentials
- Verification Status: Message confirmed by the application owner; locator not independently verified

## 5. Forgot Password
- Element: Forgot Password link
- Locator Type: Link
- Locator Value: Forgot Your Password?
- Purpose: Identify the password recovery control
- Verification Status: Verified in browser DevTools (<a> element, href /password/reset)

## 6. Register
- Element: Register link
- Locator Type: Link
- Locator Value: Register
- Purpose: Identify the registration control
- Verification Status: Verified in browser DevTools (<a> element, href /register)

## 7. Dashboard Heading
- Element: Dashboard heading
- Locator Type: Role
- Locator Value: heading[name="Dashboard"]
- Role: heading
- Accessible Name: Dashboard
- Purpose: Verify successful authentication after login
- Verification Status: Not independently verified
