/**
 * @file    def-cus-015.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-015. In plain words: the code screen does not promise more new codes than it can give, and names no number that the server does not keep.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi } from './ux-app';

// Owner's decision of 2026-12-28 (open point P-4): the limit stays 5 an hour per number, so the screen says only that it is limited.
test('DEF-CUS-015: the code screen does not promise three new codes', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.locator('input:not([type=checkbox])').nth(0).fill('Amit Verma');
  await page.locator('input:not([type=checkbox])').nth(1).fill('9876544821');
  await page.locator('input[type=checkbox]').check();
  await page.getByRole('button', { name: 'Send code' }).click();
  await expect(page.locator('#resend')).toBeVisible();
  await expect(page.locator('.cx-body')).not.toContainText('3 new codes');
  await expect(page.locator('.cx-body')).toContainText('The number of new codes is limited.');
});
