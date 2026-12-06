import { test } from '../fixtures';

// Seed for logged-out scenarios (e.g. login tests): opens the login page
// in a fresh context without signing in.

test.describe('Logged-out seed', () => {
  test('seed', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.verifyVisible(loginPage.loginButton);
  });
});
