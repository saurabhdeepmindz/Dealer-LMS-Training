/**
 * @file    def-cus-003.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-003. In plain words: the programme name and the assistant name stay after sign-in, on every screen and after a reload.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

test('DEF-CUS-003: home, menu and lesson keep the programme name and the assistant name after a full page load', async ({ page }) => {
  await mockApi(page);
  await signIn(page);
  for (const path of ['/home', '/menu', '/learn/s1/s1p1']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await expect.soft(page.locator('header'), path).toContainText('Suraksha Mitra');
    await expect.soft(page.locator('.cx-body'), path).toContainText('Mitra');
  }
});
