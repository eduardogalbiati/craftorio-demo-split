import { defineConfig } from '@playwright/test';

// The E2E scenarios talk to the running server over HTTP (no browser to install).
export default defineConfig({
  testDir: './e2e',
  timeout: 10_000,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4317' },
  webServer: {
    command: 'node server.js',
    url: 'http://localhost:4317',
    reuseExistingServer: !process.env.CI,
  },
});
