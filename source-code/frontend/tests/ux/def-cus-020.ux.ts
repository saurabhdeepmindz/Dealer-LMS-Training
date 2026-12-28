/**
 * @file    def-cus-020.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-020. In plain words: the back button draws the arrow of the mock-up.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, shape } from './ux-app';

test('DEF-CUS-020: the back arrow is the drawing of HF-CUS-02', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-02-registration-name-and-mobile-number.html');
  await page.goto('/register?dealerToken=ux');
  expect(await page.locator('.cx-back svg').evaluate(shape)).toBe(await hf.locator('.cx-back svg').evaluate(shape));
});
