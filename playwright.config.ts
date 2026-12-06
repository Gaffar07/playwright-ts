import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';   // loads env/.env.<ENV> (qa | stg | dev)

// Print once from the main process, not from every worker.
if (!process.env.TEST_WORKER_INDEX) {
  console.log(`Running against [${ENV.name.toUpperCase()}] -> ${ENV.baseUrl}`);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  forbidOnly: !!process.env.CI,            // fail CI if a test.only was committed
  // CI (GitHub Actions / Jenkins): console log + HTML report + JUnit XML for the CI test view.
  reporter: process.env.CI
    ? [
        ['list'],
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
      ]
    : 'html',
  use: {
    baseURL: ENV.baseUrl,
    testIdAttribute: 'data-test',          // Sauce Demo uses data-test
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    //for slow execution uncomment the below option 
    //launchOptions: { slowMo: 800 },
  },

  

  projects: ENV.useStorageState
    ? [
        { name: 'setup', testMatch: /auth\.setup\.ts/ },
        {
          name: 'chromium',
          use: { ...devices['Desktop Chrome'], storageState: 'tests/auth/user.json' },
          dependencies: ['setup'],
          testIgnore: [/auth\.setup\.ts/, /login\/.*\.spec\.ts/],
        },
        {
          name: 'login-tests',
          testMatch: /login\/.*\.spec\.ts/,
          use: { ...devices['Desktop Chrome'] },
        },
      ]
    : [{ name: 'chromium', testIgnore: /auth\.setup\.ts/, use: { ...devices['Desktop Chrome'] } }],
});


