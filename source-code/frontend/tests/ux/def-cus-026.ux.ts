/**
 * @file    def-cus-026.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-026. In plain words: the consent screen promises no change from the menu, which has no such option.
 */
import { expect, test } from '@playwright/test';
import { mockApi } from './ux-app';

test('DEF-CUS-026: no line about changing the choices from the menu', async ({ page }) => {
  await mockApi(page);
  await page.goto('/consent?dealerToken=ux');
  await expect(page.locator('label.cx-card').first()).toBeVisible();
  await expect(page.getByText('from the menu', { exact: false })).toHaveCount(0);
});
