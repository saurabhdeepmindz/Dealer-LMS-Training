/**
 * @file    def-cus-010.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-010. In plain words: the product fills the window: nothing is left below the button bar.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi } from './ux-app';

test('DEF-CUS-010: the button bar of the welcome screen ends at the bottom of the window', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  await expect(page.locator('.cx-action')).toBeVisible();
  const gap = await page.evaluate(() => window.innerHeight - document.querySelector('.cx-action')!.getBoundingClientRect().bottom);
  expect(Math.round(gap)).toBe(0);
});
