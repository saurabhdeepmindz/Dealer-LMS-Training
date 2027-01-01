/**
 * @file    def-cus-039.ux.ts
 * @module  Tests (UX)
 * @fix     DEF-CUS-039
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: in Edge, with the real device database: tips finished with no network are kept, the lesson is not left, and when
 * the network returns each is sent once with its own key and the device holds nothing.
 */
import { expect, test, type Page } from '@playwright/test';
import { mockApi, signIn } from './ux-app';

/** How many rows the offline queue holds on the device. */
const rows = (page: Page): Promise<number> => page.evaluate(() => new Promise<number>((resolve, reject) => {
  const open = indexedDB.open('cx-offline-queue', 1);
  open.onupgradeneeded = () => void open.result.createObjectStore('rows', { keyPath: 'id', autoIncrement: true });
  open.onerror = () => reject(open.error);
  open.onsuccess = () => {
    const count = open.result.transaction('rows').objectStore('rows').count();
    count.onsuccess = () => { open.result.close(); resolve(count.result); };
    count.onerror = () => reject(count.error);
  };
}));

test('DEF-CUS-039: tips finished offline are sent once each when the network returns', async ({ page, context }) => {
  await mockApi(page);
  let offline = false;
  const sent: string[] = [];
  await page.route('**/programme/lessons/*/progress', async (route) => {
    if (offline) return route.abort('internetdisconnected');
    sent.push(route.request().headers()['idempotency-key']);
    const data = { lessonId: 's1p1', state: 'seen', tipIndex: sent.length - 1, savedAt: '2027-01-01T10:00:00.000Z', stageState: 'open' };
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data }) });
  });
  await signIn(page);
  await page.goto('/learn/s1/s1p1');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();

  offline = true;
  await context.setOffline(true);
  for (let tip = 1; tip <= 5; tip += 1) {
    await expect(page.getByText(`${tip} of 5`)).toBeVisible();
    await page.getByRole('button', { name: tip === 5 ? 'Finish' : 'Continue' }).click();
  }
  await expect(page.getByText('You are offline')).toBeVisible();
  await expect(page).toHaveURL(/\/learn\/s1\/s1p1/);
  expect(sent).toEqual([]);
  expect(await rows(page)).toBe(5);

  offline = false;
  await context.setOffline(false);
  // the development server compiles the next screen on its first visit
  await expect(page).toHaveURL(/\/learn\/s1\/complete/, { timeout: 60_000 });
  expect(sent).toHaveLength(5);
  expect(new Set(sent).size).toBe(5);
  expect(await rows(page)).toBe(0);
});
