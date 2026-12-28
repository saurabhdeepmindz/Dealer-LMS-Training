/**
 * @file    def-cus-002.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-002. In plain words: in the dark mode of the device the screen keeps the colours and the font of the mock-up.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi, openHf } from './ux-app';

const look = () => {
  const of = (selector: string) => getComputedStyle(document.querySelector(selector)!).color;
  return { title: of('.cx-title'), text: of('.cx-bot-msg, .cx-asst-text, .cx-body'), ground: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily };
};

test('DEF-CUS-002: in dark mode the welcome screen has the colours, background and font of the design', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-01-welcome.html');
  await page.goto(ENTRY);
  await expect(page.locator('.cx-title')).toBeVisible();
  expect(await page.evaluate(look)).toEqual(await hf.evaluate(look));
});
