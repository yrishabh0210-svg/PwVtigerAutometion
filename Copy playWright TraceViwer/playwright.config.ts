// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests', /// test directory folder--

  fullyParallel: false,
  workers:2,

  timeout: 300000, 

  //retries: process.env.CI ? 2 : 0,

  reporter: [['html'], ['list']],
  retries: 2,

  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    actionTimeout: 60 * 1000,     // max time for actions like click, fill
    navigationTimeout: 120 * 1000, // max time for page navigation
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name:'firefox',
    //   use:{...devices['Desktop Chrome']},

    //},
    // {
    //   name:'webkit',
    //   use:{...devices['Desktop Chrome']},
    // },
    
  ],

  outputDir: 'test-results',
});