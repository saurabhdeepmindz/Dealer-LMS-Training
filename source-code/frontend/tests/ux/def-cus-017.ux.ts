/**
 * @file    def-cus-017.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-017. In plain words: the idle notice keeps the header of the screen, and its cover leaves no other ground below, as HF-CUS-21.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, signIn } from './ux-app';

test('DEF-CUS-017: the header is seen above the idle notice and the cover has the ground of the mock-up down to the bottom', async ({ page }) => {
  await mockApi(page, { idleSeconds: 3, noticeSeconds: 60 });
  const hf = await openHf(page, 'HF-CUS-21-are-you-still-there.html');
  await signIn(page);
  await expect(page.getByRole('button', { name: 'I am still here' })).toBeVisible();
  const headerOnTop = await page.evaluate(() => {
    const head = document.querySelector('.cx-head')!;
    const box = head.getBoundingClientRect();
    return head.contains(document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2));
  });
  expect.soft(headerOnTop, 'the header is not covered').toBe(true);
  const below = () => {
    let at: Element | null = document.elementFromPoint(innerWidth / 2, innerHeight - 20);
    while (at && getComputedStyle(at).backgroundColor === 'rgba(0, 0, 0, 0)') at = at.parentElement;
    return at ? getComputedStyle(at).backgroundColor : '';
  };
  expect(await page.evaluate(below)).toBe(await hf.evaluate(() => getComputedStyle(document.querySelector('.cx-app')!).backgroundColor));
});
