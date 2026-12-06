import { test } from '../fixtures';

// Seed test: the starting state the planner and generator work from.
// Put login, data setup and initial navigation here. Agents run this
// first, then explore/generate from the page it leaves open.

test.describe('Test group', () => {
  test('seed', async ({ loginPage, inventoryPage }) => {
    await loginPage.loginAsValidUser();
    await inventoryPage.verifyLoaded();
  });
});
