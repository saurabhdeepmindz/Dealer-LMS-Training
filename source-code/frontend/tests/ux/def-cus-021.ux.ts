/**
 * @file    def-cus-021.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-021. In plain words: each message card has the icon colour of the mock-up.
 */
import { expect, test, type Page } from '@playwright/test';
import { mockApi, openHf } from './ux-app';

const colours = (page: Page) => page.locator('.cb-ecard .h svg').evaluateAll((all) => all.slice(0, 6).map((e) => getComputedStyle(e).color));

test('DEF-CUS-021: the six icons have the colours of HF-CUS-23', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-23-error-offline-empty-and-slow-network-sta.html');
  await page.goto('/review/states');
  await page.locator('.cb-ecard').first().waitFor();
  expect(await colours(page)).toEqual(await colours(hf));
});
