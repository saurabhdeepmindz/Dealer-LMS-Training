/**
 * @file    def-cus-007.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-007. In plain words: on a phone the welcome screen has no dealer box; the mock-up draws it for the kiosk only.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi } from './ux-app';

// The kiosk side of the task ("the kiosk still shows the box") needs a rule for telling a kiosk; the fix proposal states it and brings that check.
test('DEF-CUS-007: the welcome screen on a phone shows no kiosk dealer box', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  await expect(page.locator('.cx-title')).toBeVisible();
  await expect(page.getByText('from the QR code on the kiosk', { exact: false })).toHaveCount(0);
});
