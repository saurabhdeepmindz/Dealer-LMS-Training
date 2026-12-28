/**
 * @file    def-cus-005.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-005. In plain words: in the menu, Exit session is red and the progress percentage is bold red, as drawn.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, signIn } from './ux-app';

const look = () => {
  const of = (selector: string) => {
    const s = getComputedStyle(document.querySelector(selector)!);
    return `${s.color} ${s.fontWeight}`;
  };
  return { exit: of('.cx-row.danger b'), exitIcon: of('.cx-row.danger .ic'), percent: of('.cx-row .pct') };
};

test('DEF-CUS-005: the Exit session row and the percentage look as in HF-CUS-20', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-20-menu.html');
  await signIn(page);
  await page.goto('/menu');
  await expect(page.locator('.cx-row.danger')).toBeVisible();
  await expect(page.locator('.cx-row .pct')).toBeVisible();
  expect(await page.evaluate(look)).toEqual(await hf.evaluate(look));
});
