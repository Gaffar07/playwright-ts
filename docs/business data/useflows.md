# User Flows

## Application
ACME Demo Application

## Module
User Authentication / Login

## Flow 1: Successful Login

**Objective:** Verify that a user can log in with valid credentials.

**Preconditions:**
- The login page is accessible.
- Valid test credentials are available.
- The login page locators are documented in `ui_elements.md`.

**Steps:**
1. Navigate to `https://acme-test.uipath.com/login`.
2. Enter the valid email address using `page.locator("#email")`.
3. Enter the valid password using `page.locator("#password")`.
4. Click the Login button using `page.get_by_role("button", name="Login")`.
5. Verify that the Dashboard heading is visible using `page.get_by_role("heading", name="Dashboard")`.

**Expected Result:**
- Authentication succeeds.
- The application displays the expected authenticated page.
- The Dashboard heading is visible, provided this is confirmed as the application's actual success state.

## Flow 2: Login With Invalid Credentials

**Objective:** Verify that invalid credentials are rejected.

**Preconditions:**
- The login page is accessible.
- Invalid test credentials are available.

**Steps:**
1. Navigate to the login page.
2. Enter an invalid email address or password using the documented locators.
3. Click the Login button.
4. Verify the actual authentication failure message.

**Expected Result:**
- Authentication does not succeed.
- The application displays an appropriate error message.
- The observed error message is `These credentials do not match our records.`

## Flow 3: Login With Missing Credentials

**Objective:** Verify login form validation when required fields are empty.

**Steps:**
1. Navigate to the login page.
2. Leave the email and password fields empty.
3. Click the Login button.
4. Observe the application's validation behavior.

**Expected Result:**
- The application handles the missing credentials according to its actual validation rules.
- The test must assert the verified behavior rather than assume a particular error message.

## Flow 4: Login Locator Validation

**Objective:** Ensure the documented locators identify the intended UI elements.

**Steps:**
1. Open the login page.
2. Locate the email textbox.
3. Locate the password textbox.
4. Locate the Login button.
5. Confirm that each required element exists and is usable.

**Expected Result:**
- Each supplied locator identifies the intended element.
- If a locator fails, capture the failure details for analysis.
- Do not silently replace a failed locator.

## Automation Rules
- Use the locators documented in `ui_elements.md`.
- Use valid credentials only for positive login tests.
- Use controlled test data for negative scenarios.
- Read credentials from environment variables or secure configuration.
- Do not assume a successful login based only on clicking the button.
- Do not invent unverified pages, selectors, or validation messages.
- Keep each test scenario independent where practical.
- Generate tests from the Jira acceptance criteria and verified application knowledge.
