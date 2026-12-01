import { defineConfig, devices } from '@playwright/test'

/**
 * The dev server is supervised externally, so Playwright points at it instead of starting another.
 *
 *   PLAYWRIGHT_BASE_URL   dev or preview server URL (default http://localhost:3000)
 *   E2E_APP_PAGES=true    also test authenticated pages. Requires the server to run with
 *                         VITE_DEV_AUTH_BYPASS=true and VITE_USE_MOCK_DATA=true (see .env.example).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  timeout: 90_000,
  expect: { timeout: 20_000 },
  reporter: 'list',
  use: { baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
})
