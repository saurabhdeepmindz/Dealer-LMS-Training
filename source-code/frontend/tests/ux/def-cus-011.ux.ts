/**
 * @file    def-cus-011.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-011. In plain words: the browser tab does not carry the text of the project template.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi } from './ux-app';

test('DEF-CUS-011: the tab title is not the starter text', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  await expect(page).not.toHaveTitle(/Create Next App/);
  await expect(page).toHaveTitle(/\S/);
});
