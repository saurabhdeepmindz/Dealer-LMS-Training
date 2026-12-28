/**
 * @file    hf-screens.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * Pipeline step S31 for the built customer screens: each screen beside its HF page at phone size. In plain words: saves the
 * HF picture, the application picture and the difference, and fails a screen that differs by more than its limit.
 */
import { expect, test, type Page } from '@playwright/test';
import { compareScreen, type UxScreen } from './ux-compare';
import { ENTRY, mockApi, signIn } from './ux-app';

const PHONE = { width: 390, height: 844 };
const mocked = async (page: Page) => mockApi(page);
/** A signed-in screen is reached by the journey, then by its address: a full page load, as the app's own links do. */
const after = (path: string) => async (page: Page) => {
  await signIn(page);
  await page.goto(path);
  await page.waitForLoadState('networkidle');
};
const idle = async (page: Page) => mockApi(page, { idleSeconds: 3, noticeSeconds: 20 });

const screen = (id: string, file: string, url: string, extra: Partial<UxScreen['app']> = {}): UxScreen => ({ id, viewport: PHONE, hf: { file }, app: { url, prepare: mocked, ...extra } });

const SCREENS: UxScreen[] = [
  screen('UX-CUS-01-main', 'HF-CUS-01-welcome.html', ENTRY),
  screen('UX-CUS-02-main', 'HF-CUS-02-registration-name-and-mobile-number.html', '/register?dealerToken=ux', {
    steps: async (page) => {
      await page.locator('input:not([type=checkbox])').nth(0).fill('Amit Verma');
      await page.locator('input:not([type=checkbox])').nth(1).fill('9876544821');
      await page.locator('input[type=checkbox]').check();
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    },
  }),
  screen('UX-CUS-03-main', 'HF-CUS-03-consent.html', '/consent?dealerToken=ux'),
  screen('UX-CUS-04-main', 'HF-CUS-04-enter-the-code.html', ENTRY, {
    steps: async (page) => {
      await page.getByRole('link', { name: 'Get started' }).click();
      await page.locator('input:not([type=checkbox])').nth(0).fill('Amit Verma');
      await page.locator('input:not([type=checkbox])').nth(1).fill('9876544821');
      await page.locator('input[type=checkbox]').check();
      await page.getByRole('button', { name: 'Send code' }).click();
      await page.locator('.cx-otp-box').first().waitFor();
    },
  }),
  screen('UX-CUS-05-main', 'HF-CUS-05-home-the-three-stages.html', ENTRY, { steps: signIn }),
  screen('UX-CUS-06-main', 'HF-CUS-06-lesson-tip-awareness.html', ENTRY, { steps: after('/learn/s1/s1p1') }),
  screen('UX-CUS-07-main', 'HF-CUS-07-lesson-tip-education-know-your-bike.html', ENTRY, { steps: after('/learn/s2/s2p1') }),
  screen('UX-CUS-20-main', 'HF-CUS-20-menu.html', ENTRY, { steps: after('/menu') }),
  { ...screen('UX-CUS-21-main', 'HF-CUS-21-are-you-still-there.html', ENTRY, { prepare: idle, steps: async (page) => { await signIn(page); await page.getByRole('button', { name: 'I am still here' }).waitFor(); } }), liveClock: true },
  screen('UX-CUS-22-main', 'HF-CUS-22-session-ended.html', '/ended'),
  screen('UX-CUS-23-main', 'HF-CUS-23-error-offline-empty-and-slow-network-sta.html', '/review/states'),
];

for (const s of SCREENS) {
  test(s.id, async ({ browser, baseURL }) => {
    const r = await compareScreen(browser, baseURL!, s);
    expect(r.passed, `${(r.ratio * 100).toFixed(1)} % of pixels differ; HF ${r.hfSize.join('x')}, app ${r.appSize.join('x')}; see ${r.files.diff}`).toBe(true);
  });
}

/** The three conditions that a picture at one moment does not show: dark scheme, a reload, long content. */
const ground = (page: Page) => page.evaluate(() => [getComputedStyle(document.body).backgroundColor, getComputedStyle(document.body).color]);
const sideScroll = (page: Page) => page.evaluate(() => Math.max(0, ...[...document.querySelectorAll('.cx-app *')].map((e) => Math.round(e.getBoundingClientRect().right - window.innerWidth))));

test('UX-STATE dark scheme: the screen keeps the colours of the mock-up (no dark theme is designed)', async ({ page }) => {
  await mockApi(page);
  await page.goto(ENTRY);
  const light = await ground(page);
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await ground(page)).toEqual(light);
});

test('UX-STATE reload: the home screen keeps the programme name after a full page load', async ({ page }) => {
  await mockApi(page);
  await signIn(page);
  await page.reload();
  await expect(page.locator('header')).toContainText('Suraksha Mitra');
});

test('UX-STATE long content: a very long dealer name does not push the welcome screen sideways', async ({ page }) => {
  await mockApi(page, {}, 'Shree Balaji Venkateshwara Two Wheeler Sales and Service Private Limited, Sriperumbudur Industrial Area', 'kiosk');
  await page.goto(ENTRY);
  await expect(page.getByText('Shree Balaji', { exact: false })).toBeVisible();
  expect(await sideScroll(page)).toBe(0);
});
