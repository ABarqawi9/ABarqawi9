import { defineConfig } from '@playwright/test';

const base = process.env['BASE_PATH'] ?? '/ABarqawi9/';
const url = `http://localhost:4330${base}`;

/** Tests the built site in dist/, so run `npm run build` first. */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  use: { baseURL: url },
  webServer: { command: 'npx astro preview --port 4330 --ignore-lock', url, reuseExistingServer: false },
});
