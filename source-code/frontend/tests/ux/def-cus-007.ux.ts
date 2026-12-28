/**
 * @file    def-cus-007.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-007. In plain words: on a phone the welcome screen has no dealer box; the mock-up draws it for the kiosk only.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi } from './ux-app';

// A kiosk is told by `device: 'kiosk'` of the entry answer (the rule of the DEF-CUS-007 fix proposal).
test('DEF-CUS-007: the welcome screen on a phone shows no kiosk dealer box', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  await expect(page.locator('.cx-title')).toBeVisible();
  await expect(page.getByText('from the QR code on the kiosk', { exact: false })).toHaveCount(0);
});

test('DEF-CUS-007: a kiosk shows the dealer box of HF-CUS-01', async ({ page }) => {
  await mockApi(page, {}, 'Singh Motors, Jaipur', 'kiosk');
  await page.goto(ENTRY);
  await expect(page.getByText('from the QR code on the kiosk', { exact: false })).toBeVisible();
});
