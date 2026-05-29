import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  // retries: 1,

  fullyParallel: true,

  use: {
    baseURL: process.env.BASE_URL,

    headless: false,

    screenshot: 'only-on-failure',

    video: 'on',

    trace: 'retain-on-failure',
  },

  timeout: 30000,

  expect:{
    timeout: 5000
  },

  reporter: [
    ['html', { outputFolder: 'reports' }]
  ],

});