/**
 * @file    def-cus-024.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-024. In plain words: the registration screen shows no note to reviewers.
 */
import { expect, test } from '@playwright/test';
import { mockApi } from './ux-app';

test('DEF-CUS-024: no line about where the consent wording comes from', async ({ page }) => {
  await mockApi(page);
  await page.goto('/register?dealerToken=ux');
  await expect(page.locator('input[type=checkbox]')).toBeVisible();
  await expect(page.getByText('The consent wording comes from', { exact: false })).toHaveCount(0);
});
