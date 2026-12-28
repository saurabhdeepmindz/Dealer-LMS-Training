/**
 * @file    def-cus-012.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-012. In plain words: a full page load draws the same on the server and in the browser, on every screen of the journey.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

test('DEF-CUS-012: no screen reports a rendering mismatch on a full page load', async ({ page }) => {
  const mismatches: string[] = [];
  let at = 'journey';
  const note = (text: string) => { if (/hydrat|didn't match|Minified React error #418/i.test(text)) mismatches.push(at); };
  page.on('console', (m) => note(m.text()));
  page.on('pageerror', (e) => note(e.message));
  await mockApi(page);
  await signIn(page);
  for (const path of ['/code?dealerToken=ux', '/menu', '/home', '/register?dealerToken=ux', '/consent?dealerToken=ux', '/learn/s1/s1p1']) {
    at = path;
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);
  }
  expect([...new Set(mismatches)]).toEqual([]);
});
