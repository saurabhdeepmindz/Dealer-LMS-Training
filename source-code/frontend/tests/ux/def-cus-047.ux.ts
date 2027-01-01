/**
 * @file    def-cus-047.ux.ts
 * @module  Tests (UX)
 * @fix     DEF-CUS-047
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: on a phone, after sign-out, Back never shows an empty signed-in screen: the server refuses the call and the token
 * refresh (no cookie is left, 422), and Session ended opens.
 */
import { expect, test } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

test('DEF-CUS-047: Back after sign-out on a phone shows Session ended', async ({ page }) => {
  await mockApi(page);
  let signedOut = false;
  await page.route('**/api/customer/v1/**', async (route) => {
    if (route.request().url().endsWith('/auth/session/end')) {
      signedOut = true;
      return route.fulfill({ status: 204 });
    }
    if (!signedOut) return route.fallback();
    const refresh = route.request().url().endsWith('/auth/token/refresh');
    const error = refresh ? { code: 'VALIDATION_FAILED', message: 'Some details are not right.' } : { code: 'UNAUTHENTICATED', message: 'Please sign in.' };
    return route.fulfill({ status: refresh ? 422 : 401, contentType: 'application/json', body: JSON.stringify({ error }) });
  });
  await signIn(page);
  await page.goto('/menu');
  await page.getByRole('button', { name: /Exit session/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: /Exit session/ }).click();
  await expect(page).toHaveURL(/\/ended/);
  await expect(page.getByRole('heading', { name: 'Your session has ended' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/\/ended/);
});
