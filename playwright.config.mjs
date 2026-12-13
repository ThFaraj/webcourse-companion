// playwright.config.mjs — End-to-end browser tests against the local Firebase emulators.
// Run with: npm run test:e2e   (starts the Auth + Firestore emulators and the dev server)
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 120000,
  workers: 1,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:5173', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm --prefix frontend run dev:emulators -- --host localhost --strictPort',
    url: 'http://localhost:5173',
    timeout: 120000,
    reuseExistingServer: true,
  },
});
