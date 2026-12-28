/**
 * @file    def-cus-019.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-019. In plain words: after Exit session the screen keeps the first name, and a kiosk returns to the start.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

test('DEF-CUS-019: a kiosk shows the name and the countdown after Exit session, then returns to the start', async ({ page }) => {
  await mockApi(page, { deviceKind: 'kiosk' }, 'Singh Motors, Jaipur', 'kiosk');
  await signIn(page);
  await page.locator('a.cx-menu-btn').click();
  await expect(page.getByText('11%')).toBeVisible();
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: /Exit session/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Exit session' }).click();
  await expect(page.getByText('Thank you, Amit.', { exact: false })).toBeVisible();
  await expect(page.locator('.cb-bar')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your session has ended' })).toBeHidden({ timeout: 20_000 });
});

test('DEF-CUS-019: after the idle time-out a kiosk shows the countdown and returns to the start', async ({ page }) => {
  await mockApi(page, { deviceKind: 'kiosk', idleSeconds: 6, noticeSeconds: 3 }, 'Singh Motors, Jaipur', 'kiosk');
  await signIn(page);
  await expect(page.getByRole('heading', { name: 'Your session has ended' })).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('.cb-bar')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Your session has ended' })).toBeHidden({ timeout: 20_000 });
});
