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

const hidePoints = async (page: Page) => {
  await page.locator('.cx-spot').first().waitFor();
  await page.evaluate(() => document.querySelectorAll<HTMLElement>('.cx-spot').forEach((e) => (e.style.visibility = 'hidden')));
};

/** HF-CUS-08 holds its states as hidden views of one file. */
const view = (name: string) => async (page: Page) => page.evaluate((n) => {
  for (const v of document.querySelectorAll<HTMLElement>('[data-view]')) v.hidden = v.dataset.view !== n;
}, name);
const stageDone = (id: string, stageId: string, state: string, steps = view(state)): UxScreen => ({
  id, viewport: PHONE, hf: { file: 'HF-CUS-08-stage-complete.html', steps },
  app: { url: ENTRY, prepare: mocked, steps: async (page) => { await after(`/learn/${stageId}/complete`)(page); await page.locator('.cx-stage-row').nth(2).waitFor(); } },
});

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
  // Accepted by the owner on 28 December 2026: the test data gives no place for the red points, so they are hidden in both pictures.
  { ...screen('UX-CUS-07-main', 'HF-CUS-07-lesson-tip-education-know-your-bike.html', ENTRY, { steps: async (page) => { await after('/learn/s2/s2p1')(page); await hidePoints(page); } }), hf: { file: 'HF-CUS-07-lesson-tip-education-know-your-bike.html', steps: hidePoints } },
  stageDone('UX-CUS-08-awareness', 's1', 'awareness-complete'),
  stageDone('UX-CUS-08-education', 's2', 'education-complete'),
  // The blue box of the Assessment view ("The result page takes over ...") is a note of the drawing to reviewers, not text of the product.
  stageDone('UX-CUS-08-assessment', 's3', 'assessment-complete-shown-with-the-result-instead', async (page) => {
    await view('assessment-complete-shown-with-the-result-instead')(page);
    await page.evaluate(() => document.querySelector('[data-view="assessment-complete-shown-with-the-result-instead"] .cx-alert')?.remove());
  }),
  screen('UX-CUS-20-main', 'HF-CUS-20-menu.html', ENTRY, { steps: after('/menu') }),
  // DEF-CUS-030: the title of the drawing's sample page behind the notice is not part of the notice.
  { ...screen('UX-CUS-21-main', 'HF-CUS-21-are-you-still-there.html', ENTRY, { prepare: idle, steps: async (page) => { await signIn(page); await page.getByRole('button', { name: 'I am still here' }).waitFor(); } }), liveClock: true, hf: { file: 'HF-CUS-21-are-you-still-there.html', steps: async (page) => page.evaluate(() => {
      for (const t of document.querySelectorAll<HTMLElement>('.cx-title')) if (t.textContent === 'Hazard scenarios') t.style.display = 'none';
    }) } },
  // DEF-CUS-031: through Exit session, as a customer on a phone gets there; opened by its address the screen has no name.
  { ...screen('UX-CUS-22-main', 'HF-CUS-22-session-ended.html', ENTRY, {
    steps: async (page) => {
      await signIn(page);
      await page.locator('a.cx-menu-btn').click();
      await page.getByText('11%').waitFor();
      await page.waitForLoadState('networkidle');
      await page.getByRole('button', { name: /Exit session/ }).click();
      await page.getByRole('dialog').getByRole('button', { name: 'Exit session' }).click();
      await page.getByText('Thank you, Amit.', { exact: false }).waitFor();
    },
  }),
    // A phone shows the come-back line, which the drawing has as its own state.
    hf: { file: 'HF-CUS-22-session-ended.html', steps: async (page) => page.evaluate(() => {
      for (const view of document.querySelectorAll<HTMLElement>('[data-view]')) view.hidden = view.dataset.view !== 'phone-with-a-come-back-any-time-line';
    }) } },
  // DEF-CUS-032: the first part only. The drawing's "Wording is ours ..." is a note to reviewers; the second list of the review page is another state of the drawing.
  {
    id: 'UX-CUS-23-main',
    viewport: PHONE,
    hf: { file: 'HF-CUS-23-error-offline-empty-and-slow-network-sta.html', steps: async (page) => page.evaluate(() => {
      for (const p of document.querySelectorAll('.cx-sub')) p.textContent = (p.textContent ?? '').replace(/\s*Wording is ours until Hero sends theirs\.?/, '');
    }) },
    app: { url: ENTRY, prepare: mocked, steps: async (page) => {
      await signIn(page);
      await page.goto('/review/states');
      await page.locator('.cb-ecard').first().waitFor();
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => (document.querySelectorAll<HTMLElement>('.cx-body')[1]!.style.display = 'none'));
    } },
  },
];

for (const s of SCREENS) {
  test(s.id, async ({ browser, baseURL }) => {
    const r = await compareScreen(browser, baseURL!, s);
    expect(r.passed, `${(r.ratio * 100).toFixed(1)} % of pixels differ; HF ${r.hfSize.join('x')}, app ${r.appSize.join('x')}; see ${r.files.diff}`).toBe(true);
  });
}

/** TC-CUS03-011-E05, E08, E09 and E12: what each button of the stage-complete screen really opens. */
const stageScreen = async (page: Page, stageId: string) => {
  await mockApi(page);
  await signIn(page);
  await page.goto(`/learn/${stageId}/complete`);
  await page.locator('.cx-stage-row').nth(2).waitFor();
};

test('UX-CUS-08 tap: Next: Education opens the first Education tip', async ({ page }) => {
  await stageScreen(page, 's1');
  await page.getByRole('link', { name: 'Next: Education' }).click();
  await expect(page).toHaveURL(/\/learn\/s2\/s2p1$/);
  await expect(page.getByText('Your brakes')).toBeVisible();
});

test('UX-CUS-08 tap: Back to home opens the home screen', async ({ page }) => {
  await stageScreen(page, 's1');
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL(/\/home$/);
});

test('UX-CUS-08 tap: the quiz buttons open the Coming soon page', async ({ page }) => {
  await stageScreen(page, 's3');
  await page.getByRole('link', { name: 'See my result' }).click();
  await expect(page).toHaveURL(/\/coming-soon\?feature=quiz$/);
  await expect(page.getByText('Coming soon')).toBeVisible();
});

test('UX-CUS-08 not complete: a stage that is not complete shows the home screen', async ({ page }) => {
  await mockApi(page);
  await page.route('**/programme/stages/*/completion', (route) => route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ code: 'STAGE_NOT_COMPLETE', message: 'Not complete.', requestId: 'ux-409', fields: [] }) }));
  await signIn(page);
  await page.goto('/learn/s2/complete');
  await expect(page).toHaveURL(/\/home$/);
});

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
