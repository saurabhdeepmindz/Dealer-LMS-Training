/**
 * @file    def-cus-009.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-009. In plain words: the pin of the dealer line, the shield of the consent note and the arrow of the full text are those of the mock-ups.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, shape } from './ux-app';

test('DEF-CUS-009: the dealer line of the registration has the pin of HF-CUS-02', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-02-registration-name-and-mobile-number.html');
  await page.goto('/register?dealerToken=ux');
  const icon = (p: typeof page) => p.locator('.cx-alert', { hasText: 'You are at' }).first().locator('svg');
  await expect(icon(page)).toBeVisible();
  expect(await icon(page).evaluate(shape)).toBe(await icon(hf).evaluate(shape));
});

test('DEF-CUS-009: the consent note has the shield and the full text link the arrow of HF-CUS-03', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-03-consent.html');
  await page.goto('/consent?dealerToken=ux');
  const shield = (p: typeof page) => p.locator('.cx-alert', { hasText: 'We keep nothing about children' }).locator('svg').first();
  const link = (p: typeof page) => p.locator('[data-ft]').first();
  await expect(link(page)).toBeVisible();
  expect.soft(await shield(page).evaluate(shape), 'shield').toBe(await shield(hf).evaluate(shape));
  await expect.soft(link(page).locator('svg'), 'arrow beside Read the full text').toHaveCount(1);
  if (await link(page).locator('svg').count()) expect(await link(page).locator('svg').evaluate(shape)).toBe(await link(hf).locator('svg').evaluate(shape));
});
