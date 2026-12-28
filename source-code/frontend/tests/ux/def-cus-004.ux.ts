/**
 * @file    def-cus-004.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-004. In plain words: on a lesson taller than the window the button bar stays at the bottom and Skip can be seen.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

test('DEF-CUS-004: the button bar of a long lesson stays inside the window', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await mockApi(page);
  await signIn(page);
  await page.goto('/learn/s2/s2p1');
  await expect(page.getByText('Your brakes')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(700);
  await expect(page.getByRole('button', { name: 'Skip' })).toBeInViewport({ ratio: 1 });
});
