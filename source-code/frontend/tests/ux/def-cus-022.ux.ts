/**
 * @file    def-cus-022.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-022. In plain words: the base text size and line height are those of the mock-ups.
 */
import { expect, test, type Page } from '@playwright/test';
import { ENTRY, mockApi, openHf } from './ux-app';

const base = (page: Page) => page.evaluate(() => [getComputedStyle(document.body).fontSize, getComputedStyle(document.body).lineHeight]);

test('DEF-CUS-022: body text is 14 px on 22 px', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-01-welcome.html');
  await page.goto(ENTRY);
  expect(await base(page)).toEqual(await base(hf));
});
