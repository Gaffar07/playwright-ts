import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';   // loads env/.env.<ENV> (qa | stg | dev)

// Print once from the main process, not from every worker.
if (!process.env.TEST_WORKER_INDEX) {
  console.log(`Running against [${ENV.name.toUpperCase()}] -> ${ENV.baseUrl}`);
}

/** tests/api and tests/hybrid run against the booking app, in their own projects. */
const BOOKING_TESTS = /tests[\\/](api|hybrid)[\\/]/;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  forbidOnly: !!process.env.CI,            // fail CI if a test.only was committed

  // Allure runs everywhere (local + CI). CI also gets JUnit XML for the CI test view.
  reporter: process.env.CI
    ? [
        ['list'],
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['allure-playwright', { resultsDir: 'allure-results' }],
      ]
    : [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright', { resultsDir: 'allure-results' }],
      ],

  use: {
    baseURL: ENV.baseUrl,
    testIdAttribute: 'data-test',          // Sauce Demo uses data-test
    screenshot: 'only-on-failure',         // screenshot attached on failure
    trace: 'retain-on-failure',            // optional, but very useful for debugging
    video: 'retain-on-failure',            // optional

    // for slow execution uncomment the below option
    // launchOptions: { slowMo: 800 },
  },

  projects: [
    // Sauce Demo UI tests
    ...(ENV.useStorageState
      ? [
          { name: 'setup', testMatch: /auth\.setup\.ts/ },
          {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'], storageState: 'tests/auth/user.json' },
            dependencies: ['setup'],
            testIgnore: [/auth\.setup\.ts/, /login\/.*\.spec\.ts/, BOOKING_TESTS],
          },
          {
            name: 'login-tests',
            testMatch: /login\/.*\.spec\.ts/,
            use: { ...devices['Desktop Chrome'] },
          },
        ]
      : [
          {
            name: 'chromium',
            testIgnore: [/auth\.setup\.ts/, BOOKING_TESTS],
            use: { ...devices['Desktop Chrome'] },
          },
        ]),

    // Booking app: pure API tests (no browser is opened)
    {
      name: 'api',
      testMatch: /tests[\\/]api[\\/].*\.spec\.ts/,
      use: { baseURL: ENV.booking.baseUrl },
    },
    // Booking app: data set up through the API, verified in the browser
    {
      name: 'hybrid',
      testMatch: /tests[\\/]hybrid[\\/].*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: ENV.booking.baseUrl,
        testIdAttribute: 'data-testid',    // the booking app uses data-testid
      },
    },
  ],
});