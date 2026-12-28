/**
 * @file    playwright.config.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * Settings of the browser checks of pipeline step S31. In plain words: starts the web application on its own port, uses the
 * installed Edge (no browser is downloaded) and runs the screen comparison and the defect checks in tests/ux. Unit specs stay
 * with vitest (`npm run test:unit`). Run: `npm run test:ux`.
 */
import { defineConfig } from '@playwright/test';

const PORT = 3400;

export default defineConfig({
  testDir: './tests/ux',
  testMatch: /(hf-screens|def-cus-\d{3})\.ux\.ts$/,
  outputDir: './node_modules/.cache/playwright',
  workers: 1,
  timeout: 120_000,
  reporter: [['list']],
  use: { baseURL: `http://localhost:${PORT}`, channel: process.env.UX_CHANNEL ?? 'msedge', viewport: { width: 390, height: 844 } },
  webServer: { command: `node node_modules/next/dist/bin/next dev -p ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: false, timeout: 180_000, env: { REVIEW_BUILD: 'true' } },
});
