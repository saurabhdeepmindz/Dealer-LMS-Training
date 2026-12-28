/**
 * @file    def-cus-014.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-014. In plain words: a long programme name never runs under the language switch.
 */
import { expect, test } from '@playwright/test';
import { mockApi } from './ux-app';

for (const [width, name] of [[360, 'Suraksha Mitra'], [390, 'Sadak Suraksha Sathi']] as const) {
  test(`DEF-CUS-014: at ${width} px the name "${name}" stays left of the language switch`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await mockApi(page);
    await page.route('**/auth/entry**', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ data: { state: 'ACTIVE', language: 'en', dealer: { name: 'Singh Motors' }, tenant: { programmeName: name, logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] } } }) }));
    await page.goto('/register?dealerToken=ux');
    await expect(page.locator('.cx-logo-text b')).toHaveText(name);
    const overlap = await page.evaluate(() => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.cx-logo-text b')!);
      return Math.round(range.getBoundingClientRect().right - document.querySelector('.cx-lang')!.getBoundingClientRect().left);
    });
    expect(overlap).toBeLessThanOrEqual(0);
  });
}
