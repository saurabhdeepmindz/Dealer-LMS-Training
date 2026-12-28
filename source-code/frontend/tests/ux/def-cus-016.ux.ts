/**
 * @file    def-cus-016.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-016. In plain words: a sign-in on a kiosk is kept as a kiosk session on the device.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

for (const device of ['kiosk', undefined] as const) {
  test(`DEF-CUS-016: the session of a sign-in on a ${device ?? 'phone'} is stored as such`, async ({ page }) => {
    await mockApi(page, {}, 'Singh Motors, Jaipur', device);
    await signIn(page);
    const kept = await page.evaluate(() => JSON.parse(sessionStorage.getItem('cx-session') ?? '{}').deviceKind);
    expect(kept).toBe(device ?? 'phone');
  });
}
