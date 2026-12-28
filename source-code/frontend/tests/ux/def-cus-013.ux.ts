/**
 * @file    def-cus-013.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-013. In plain words: the icons have the size of the mock-up, whose style sheet sets it for every icon.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, signIn } from './ux-app';

const sizes = (selector: string) => [...document.querySelectorAll(selector)].map((e) => `${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).filter((size) => size !== '0x0');

test('DEF-CUS-013: the icons of the header and of the menu rows have the size of HF-CUS-20', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-20-menu.html');
  await signIn(page);
  await page.goto('/menu');
  await expect(page.locator('.cx-row .pct')).toBeVisible();
  for (const selector of ['.cx-head svg.ic', '.cx-row svg.ic']) expect.soft(await page.evaluate(sizes, selector), selector).toEqual(await hf.evaluate(sizes, selector));
});
