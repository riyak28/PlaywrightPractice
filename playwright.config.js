// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests',
  timeout: 40 * 1000,
  expect: {
    timeout: 40 * 1000,
  },

//  retries:3,
  reporter: 'html',
  use: {
    browserName: 'chromium',
    trace: 'on-first-retry', // Optional: enables trace viewer on retryr

  },

  /* Uncomment to run tests on multiple browsers */
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
      visualViewport:{width:1400,height:700},
      screenshot:"on",
      video:"on",
      trace:"on"
       },
    },]
    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  */

  /* Uncomment to start a dev server before tests */
  /*
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
  */
});

export default config;
