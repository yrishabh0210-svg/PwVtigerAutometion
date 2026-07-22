import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Test directory
  testDir: './tests',

  // Global timeout per test
 

  // Run tests in parallel
  fullyParallel: false,

 
  reporter: [
    ['html', { outputFile: 'test-results/results.xml' }],
  ],

  // Shared settings for all projects
  use: {
    // Base URL
   // baseURL: 'http://localhost:3000',

    // Run browser in headless mode
    headless: false,

    // Capture screenshot on failure
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

  
  },

  // Start local server before tests
  

  // Browser projects
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //   },
    // },

    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //   },
    // },
  ],

  // Output directory

});