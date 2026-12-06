# Business Rules

## Application
ACME Demo Application

## Module
User Authentication / Login

## 1. Login Requirements
- The user must provide an email address and password to attempt authentication.
- The login form must use the verified locators supplied by the user or discovered from the actual application.
- The test must click the Login button using the verified locator.

## 2. Successful Login
- When valid credentials are provided, verify that the application navigates to the expected authenticated page.
- Verify successful authentication using an observable application state, such as a page heading or authenticated-page URL, when confirmed by the application.
- Do not assume that clicking Login means authentication succeeded.

## 3. Failed Login
- When invalid credentials are provided, verify the application's actual error response.
- The current observed error message is: "These credentials do not match our records."
- Do not assume whether the email address or password is incorrect based only on this message.
- Verify that failed authentication does not incorrectly satisfy the successful-login test.

## 4. Locator Rules
- Prefer locators explicitly supplied by the user or verified against the live page.
- Do not invent selectors or replace supplied locators without evidence.
- If a required locator is missing or cannot be verified, report it rather than guessing.
- Keep page locators in the appropriate page object when the framework uses the Page Object Model.

## 5. Test Data and Credentials
- Use approved test accounts for positive login scenarios.
- Use intentionally invalid credentials for negative login scenarios.
- Do not hardcode real passwords or secrets in generated test scripts.
- Read sensitive test values from environment variables or secure configuration.

## 6. Automation and Failure Handling
- Assert the expected result for each test scenario.
- Distinguish authentication or test-data failures from locator failures.
- Do not trigger locator healing solely because the application rejects credentials.
- If the failure category cannot be established from available evidence, request review instead of making assumptions.

## 7. Knowledge Limitations
- Only treat behavior observed in the application or documented in verified requirements as confirmed.
- Do not invent password policies, account-lockout rules, CAPTCHA behavior, session-expiration rules, or multi-factor authentication requirements.
- Update these rules when additional verified application behavior or Jira acceptance criteria become available.



# Health Insurance Business Rules

## Age

- Minimum eligible age: 18
- Maximum eligible age: 65
- Age below 18 must be rejected
- Age above 65 must be rejected
- Age 18 is valid
- Age 65 is valid

## ID Proof

- ID proof is mandatory
- Missing ID proof must be rejected
- Invalid ID proof must be rejected

## Payment

- Payment must be successful before policy issuance
- Failed payment must not issue a policy
- Pending payment must not issue a policy

## Active Policy

- Customer can have only one active policy
- A customer with an existing active policy cannot create another one