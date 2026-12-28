/**
 * @file    def-cus-025.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-025. In plain words: the consent sentence names the owner of the programme, as the tenant settings give it.
 */
import { expect, test } from '@playwright/test';
import { mockApi } from './ux-app';

test('DEF-CUS-025: the consent sentence names Hero MotoCorp', async ({ page }) => {
  await mockApi(page);
  await page.goto('/?dealerToken=ux');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByText('I agree that Hero MotoCorp and its dealer', { exact: false })).toBeVisible();
});
