/**
 * @file    playwright.production.config.ts
 * @module  Tests (production build)
 *
 * @description
 * Settings of the production check. In plain words: builds the web application, serves the build on its own port and opens it in
 * the installed Edge. A server already on the port is not used, so the check cannot pass on an old build.
 */
import { defineConfig } from '@playwright/test';

const PORT = 3410;
const NEXT = 'node node_modules/next/dist/bin/next';

export default defineConfig({
  testDir: './tests/production',
  testMatch: /screens\.prod\.ts$/,
  outputDir: './node_modules/.cache/playwright-production',
  workers: 1,
  timeout: 60_000,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${PORT}`, channel: 'msedge', viewport: { width: 390, height: 844 } },
  webServer: { command: `${NEXT} build && ${NEXT} start -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: false, timeout: 420_000, env: { REVIEW_BUILD: 'false', API_ORIGIN: '' } },
});
