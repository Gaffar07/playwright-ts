# SCRUM-14 context (Login feature)

Requirement: `requirements/SCRUM-14.md`. Key terms: login page, valid login -> /inventory.html, invalid credentials error + stay on login page, Login button visible/enabled, forgot-password link, register link, locked-out and empty-field extras, tag @SCRUM-14, no raw selectors, credentials from ENV.

## Relevant app knowledge
- No `docs/` folder exists in the repo. App knowledge comes from `specs/sauce-demo.plan.md`, `README.md` and the code.
- `specs/sauce-demo.plan.md` (overview): "Sauce Demo (https://www.saucedemo.com) ... verified live on 2026-10-31. Credentials: standard_user / secret_sauce ... Locators: login #user-name, #password, #login-button, [data-test=error], [data-test=error-button]".
- `specs/sauce-demo.plan.md` 1.1: login page shows Username, Password, Login button, accepted-usernames list and "Password for all users: secret_sauce"; after login URL is /inventory.html, title 'Products', 6 products.
- `specs/sauce-demo.plan.md` 1.2/1.3: invalid username/password -> stays on `/`, error "Epic sadface: Username and password do not match any user in this service" (this answers the open question on the exact error text, verified live per the plan; not re-verified here).
- `specs/sauce-demo.plan.md` 1.4/1.5/1.6/1.7: empty username "Epic sadface: Username is required"; empty password "Epic sadface: Password is required"; both empty -> username error; locked_out_user "Epic sadface: Sorry, this user has been locked out."
- `config/env.ts`: ENV selected by `ENV` var, else `env/current`, else qa; exposes `ENV.baseUrl`, `ENV.username`, `ENV.password` (values not read here).
- `playwright.config.ts`: `testDir: './tests'`, `baseURL: ENV.baseUrl`, `testIdAttribute: 'data-test'`, single `chromium` project.
- Forgot-password / register links: nothing in the plan, LoginPage or tests mentions them. The plan's login section lists only username, password, Login button, hints, error banner. Consistent with the requirement's "out of scope" claim, but no repo file explicitly confirms the app lacks them (see Gaps).

## Existing tests on the same flow (skip duplicates)
All in `tests/login/`, `test.describe('Login and Session', { tag: ['@regression', '@login'] })`, seed `tests/seed-logged-out.spec.ts`. None carries @SCRUM-14.
- `login-happy.spec.ts` - "[Happy] Login with standard_user" (opens page, verifyOnLoginPage, credential hints, login with ENV creds, URL = InventoryPage.url, title Products, 6 products, cart 0)
- `invalid-username.spec.ts` - "[Negative] Invalid username" (verifyOnLoginPage + credentialsMismatch)
- `invalid-password.spec.ts` - "[Negative] Invalid password" (verifyOnLoginPage, URL not inventory, credentialsMismatch)
- `empty-username.spec.ts`, `empty-password.spec.ts`, `both-empty.spec.ts`, `locked-out.spec.ts`, `case-sensitive.spec.ts`, `dismiss-error.spec.ts`, `direct-inventory.spec.ts`, `direct-cart.spec.ts`, `logout.spec.ts`
- Also `tests/seed.spec.ts` (logged-in seed), `tests/seed-logged-out.spec.ts` (opens login page, `verifyVisible(loginPage.loginButton)` only).
- Not present: any test asserting the Login button is enabled.

## Plan coverage vs SCRUM-14 (`specs/sauce-demo.plan.md`)

### (a) Already in the plan (and already implemented as specs)
| SCRUM-14 criterion | Plan scenario | Spec file |
|---|---|---|
| 1 Successful login lands on /inventory.html | Section 1, 1.1 "[Happy] Login with standard_user" | `tests/login/login-happy.spec.ts` |
| 2 Invalid credentials: error + stay on login page | 1.2 "[Negative] Invalid username"; 1.3 "[Negative] Invalid password" | `invalid-username.spec.ts`, `invalid-password.spec.ts` |
| 3 Login button visible (partial) | 1.1 step 1 "Login page shows Username, Password fields and Login button" | `login-happy.spec.ts` via `verifyOnLoginPage()` (visible only, not enabled) |
| Open question: locked-out and empty-field extras | 1.4, 1.5, 1.6, 1.7 (also 1.8 case-sensitive, 1.9 dismiss error) | corresponding files in `tests/login/` |

### (b) Acceptance criteria NOT yet covered by the plan
- Criterion 3: Login button is **enabled** (plan only says shown). Needs a new scenario, e.g. "Login button is visible and enabled", using `loginPage.verifyVisible(loginPage.loginButton)` and `loginPage.verifyEnabled(loginPage.loginButton)`.
- Criteria 4 and 5 (forgot password / register link): not in the plan. They are declared out of scope, so the planner should add no scenario, only record the decision (optionally a negative check, which would need a locator that does not exist in LoginPage).
- Tagging: no existing test is tagged `@SCRUM-14`. Existing scenarios 1.1-1.3 map to it, so the planner must decide between adding `@SCRUM-14` to the existing specs or adding SCRUM-14 specs that duplicate them (prefer reuse or tagging; do not duplicate).
- Open question on error text: the plan and `MESSAGES.credentialsMismatch` give the text, so it is effectively answered.

## Available Page Object methods
`pages/LoginPage.ts` (class `LoginPage extends BaseActions`, `static url = /\/$/`):
- Locators: `usernameInput`, `passwordInput`, `loginButton`, `errorMessage`, `errorCloseButton`, `acceptedUsernamesHeading`, `credentialsInfo`, `passwordInfo`
- Actions: `open()`, `enterUsername()`, `enterPassword()`, `clickLogin()`, `login(username?, password?)`, `loginAsValidUser()`, `dismissError()`
- Verifications: `verifyOnLoginPage()`, `verifyError(message)`, `verifyErrorDismissed()`, `verifyFieldValues()`, `verifyCredentialHints()`
- Inherited from `utils/BaseActions.ts`: `verifyUrl`, `verifyUrlNot`, `verifyVisible`, `verifyHidden`, `verifyNotPresent`, `verifyText`, `verifyContainsText`, `verifyValue`, `verifyCount`, `verifyAttribute`, `verifyNotEmpty`, `verifyEnabled(locator)`, `verifyDisabled(locator)`
- `InventoryPage.url` (used in `login-happy.spec.ts`), `inventoryPage.header.verifyTitle`, `header.verifyCartCount`, `inventoryPage.verifyProductCount`
- Missing: no locator or method for a forgot-password or register link, and no dedicated `verifyLoginButtonEnabled` (can be composed from `verifyEnabled(loginButton)`; `verifyEnabled` exists on BaseActions, so no new locator is needed).

## Fixtures and test data
- `fixtures/index.ts`: `test` extended with `loginPage`, `inventoryPage`, `productDetailPage`, `cartPage`, `checkoutInfoPage`, `checkoutOverviewPage`, `checkoutCompletePage`, `header`; re-exports `expect`.
- `testData/testData.ts`: `USERS` (`lockedOut`, `invalid` = bad_user, `wrongCase`, `wrongPassword`), `MESSAGES` (`credentialsMismatch`, `usernameRequired`, `passwordRequired`, `lockedOut`, `loginRequired(path)`).
- Valid credentials: `ENV.username` / `ENV.password` from `config/env.ts` (import `{ ENV } from '../../config/env'`). Env files were not read.
- Missing: a "nonexistent password" constant (existing specs use `USERS.invalid` with `ENV.password`, or `ENV.username` with `USERS.wrongPassword`). A both-wrong case (bad username AND bad password) has no constant; only existing constants `USERS.invalid` and `USERS.wrongPassword` can be combined.

## Conventions
- Spec header: `// spec: specs/sauce-demo.plan.md` and `// seed: tests/seed-logged-out.spec.ts`.
- Import `test` from `../../fixtures`; Page Objects via fixtures; no raw locators in specs (README.md).
- `test.describe('Login and Session', { tag: ['@regression', '@login'] }, ...)`; test names prefixed `[Happy]`, `[Negative]`, `[Edge]`. Requirement adds `@SCRUM-14` (e.g. `tag: ['@regression', '@login', '@SCRUM-14']`).
- Folder: `tests/login/<kebab-name>.spec.ts`. Run by tag: `npm run test:login`.
- Generated tests are not run until approved (requirement).

## Gaps
1. No `docs/` folder, so no written app documentation beyond the plan and README.
2. No file confirms that the login page has no forgot-password or register link (criteria 4 and 5); only absence in the plan and LoginPage. No locators exist for them.
3. No existing test asserts the Login button is enabled (criterion 3); `verifyEnabled` exists in BaseActions and `loginButton` exists, so this needs no new locator.
4. No test is tagged `@SCRUM-14`; no convention exists for Jira-key tags.
5. No test-data constant for a nonexistent username plus nonexistent password together.
6. The error text is verified only by the plan (dated 2026-10-31) and `testData/testData.ts`; not re-checked against the live app.
