# Application Overview

**Application Name:** ACME Demo Application

**Environment:** QA

**Base URL:** https://acme-test.uipath.com/login

**Purpose:**
The application provides a login interface that allows users to authenticate using their email address and password.

**Primary Module:**
User Authentication / Login

**Login Flow:**

1. Navigate to the login page.
2. Enter the email address.
3. Enter the password.
4. Click the Login button.
5. Verify the authentication result.
6. If authentication succeeds, verify that the expected authenticated page is displayed.
7. If authentication fails, verify the appropriate error message.

**Important Testing Rules:**

- Use the login-page locators explicitly supplied by the user or verified from the application.
- Do not invent or guess locators, URLs, or page elements.
- Use valid test credentials for positive login scenarios.
- Use invalid credentials for negative login scenarios.
- Validate the actual application response rather than assuming login succeeded.
- If required locators or test credentials are missing, report the missing information instead of guessing.
- Do not hardcode credentials in generated test scripts; use environment variables or secure test configuration.
