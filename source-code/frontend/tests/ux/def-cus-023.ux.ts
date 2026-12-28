/**
 * @file    def-cus-023.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-023. In plain words: the text of the consent boxes starts where it does in the mock-up.
 */
import { expect, test, type Page } from '@playwright/test';
import { mockApi, openHf } from './ux-app';

const textBox = async (page: Page) => page.locator('label.cx-card > span').first().evaluate((e) => [Math.round(e.getBoundingClientRect().x), Math.round(e.getBoundingClientRect().width)]);

test('DEF-CUS-023: consent text has the place and width of HF-CUS-03', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-03-consent.html');
  await page.goto('/consent?dealerToken=ux');
  await page.locator('label.cx-card').first().waitFor();
  expect(await textBox(page)).toEqual(await textBox(hf));
});
