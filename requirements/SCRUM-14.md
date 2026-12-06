# SCRUM-14: Login Feature

Source: Jira SCRUM-14 (Story). Adapted for the Playwright + TypeScript project.

## Description
Login behaviour on the login page of the application under test (SauceDemo,
base URL from the active environment).

## Acceptance criteria (testable behaviour)
1. Successful login: a user with valid credentials logs in and lands on the
   products page (`/inventory.html`).
2. Invalid credentials: a wrong username or password shows an error message
   and the user stays on the login page.
3. Login button: the Login button is visible and enabled on the login page.
4. Forgot password link: out of scope for this app (the page has no such link).
   Confirm and drop, or keep it only if the app is changed.
5. Register link: out of scope for this app (the page has no such link).
   Confirm and drop, or keep it only if the app is changed.

## Test constraints (replaces Jira criteria 6 to 8)
- Language and framework: TypeScript with Playwright Test.
- Reuse the existing Page Objects and fixtures (`LoginPage`, `loginPage` fixture).
  Do not add raw selectors in spec files.
- Use only locators that already exist in the Page Objects. If one is missing,
  report it instead of guessing.
- Credentials and URL come from the environment config (`ENV`, env files).
  Never write credentials in specs or in this file.
- Generated tests are saved for review and are not run until approved.
- Tag every test `@SCRUM-14`.

## Test data
- Valid user: from the environment config.
- Invalid user: a username and password that do not exist.
- Expected error text: confirm against the live app and `LoginPage`
  (SauceDemo uses the form "Epic sadface: ...").

## Linked issues
- None

## Decisions from comments
- None

## Open questions
- Confirm criteria 4 and 5 are out of scope for this app.
- Confirm the exact invalid-login error text.
- Should locked-out and empty-field cases be added as extra scenarios?

## Changes from the Jira text
- Criteria 6 to 8 were process instructions, so they moved to "Test constraints".
- Python and Pytest in criterion 8 became TypeScript and Playwright.
- `ui_elements.md` was replaced by the existing Page Objects.
- Placeholders for the URL, credentials and landing page were filled from the
  project setup.