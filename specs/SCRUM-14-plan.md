# SCRUM-14 Test Plan

## Application Overview

Incremental test plan for Jira SCRUM-14 (Login feature) on Sauce Demo (https://www.saucedemo.com), verified live on 2026-12-04. Covers only the gap not in specs/sauce-demo.plan.md section "1. Login and Session": acceptance criterion 3, Login button is visible AND enabled (the existing plan only checks it is shown). Criteria 1 and 2 (valid and invalid login) and locked-out/empty-field extras are already covered by scenarios 1.1-1.7 and are intentionally not duplicated. Criteria 4 and 5 (Forgot password link, Register link) are out of scope: confirmed live that the login page has no links at all (no anchor elements); the only interactive elements are Username textbox, Password textbox and the Login submit button (#login-button, input type=submit). No scenario is added for them. Implementation notes: reuse loginPage.loginButton with BaseActions.verifyVisible and BaseActions.verifyEnabled (no raw locators in the spec). Tag @regression @login @SCRUM-14. Assumes a fresh browser context, not logged in.

## Test Scenarios

### 1. Login Button (SCRUM-14)

**Seed:** `tests/seed-logged-out.spec.ts`

#### 1.1. [Happy] Login button is visible and enabled

**File:** `tests/login/login-button-enabled.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/ in a fresh context (not logged in), e.g. loginPage.open(). Do not enter any credentials.
    - expect: Login page is displayed at /
    - expect: Username and Password fields are shown
  2. Verify the Login button using loginPage.verifyVisible(loginPage.loginButton)
    - expect: Login button (labelled 'Login') is visible
  3. Verify the Login button using loginPage.verifyEnabled(loginPage.loginButton)
    - expect: Login button is enabled (not disabled), even while both fields are empty
    - expect: URL is still / (no click performed)
