/**
 * @file    def-cus-018.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-018. In plain words: a page loaded from the server keeps its spacing: no style is refused by the security policy.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

for (const path of ['/menu', '/review/states']) {
  test(`DEF-CUS-018: ${path} has no inline style that the policy refuses`, async ({ page }) => {
    await mockApi(page);
    await signIn(page);
    await page.goto(path);
    await page.locator('.cx-body > *').first().waitFor();
    // A style attribute written by the server is refused: the attribute is there and the style is empty.
    const refused = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.cx-app [style]')].filter((e) => e.style.length === 0).map((e) => e.getAttribute('style')));
    expect(refused).toEqual([]);
  });
}

test('DEF-CUS-018: the menu rows are 12 px apart, as HF-CUS-20', async ({ page }) => {
  await mockApi(page);
  await signIn(page);
  await page.goto('/menu');
  const rows = page.locator('a.cx-row, button.cx-row');
  await expect(rows).toHaveCount(3);
  const [a, b] = [await rows.nth(0).boundingBox(), await rows.nth(1).boundingBox()];
  expect(Math.round(b!.y - a!.y - a!.height)).toBe(12);
});

test('DEF-CUS-018: the colours of the tenant apply, also after a full page load', async ({ page }) => {
  await mockApi(page);
  await page.route('**/api/customer/v1/auth/entry**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: { state: 'ACTIVE', language: 'en', dealer: { name: 'Singh Motors, Jaipur' }, tenant: { programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'], theme: { '--primary-500': '#00aa55' } } } }) }));
  const mark = () => page.locator('.cx-logo-mark').evaluate((e) => getComputedStyle(e).backgroundColor);
  await signIn(page);
  await expect.poll(mark).toBe('rgb(0, 170, 85)');
  await page.goto('/menu');
  await expect.poll(mark).toBe('rgb(0, 170, 85)');
});
