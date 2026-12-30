/**
 * @file    screens.prod.ts
 * @module  Tests (production build)
 *
 * @description
 * Closing check of every sprint (DEF-PLT-017): every built screen on a production build in Edge. In plain words: the screens are
 * built and served as in a real environment, and each must run under the security policy. A screen passes only when nothing is
 * refused by the policy, React has started, the screen's own words are shown and every page response has the expected policy,
 * its own nonce and may not be cached. The answers of the API are the synthetic ones of the screen checks. Run:
 * `npm run test:production`.
 */
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { expect, test, type Page, type Response } from '@playwright/test';
import { ENTRY, mockApi, signIn } from '../ux/ux-app';
import { cacheProblems, listProblems, nonceOf, nonceRepeatProblems, policyProblems, scriptProblems } from './rules';

interface Screen {
  /** The pattern of the page file, or null for an address that has none. */
  page: string | null;
  address: string;
  status?: number;
  /** Signed in by the journey first, then the address is opened. */
  signedIn?: boolean;
  /** What the screen must show: proof that the page did its work. */
  shows: (page: Page) => Promise<void>;
}

const text = (words: string) => async (page: Page) => expect(page.getByText(words, { exact: false }).first()).toBeVisible();

const fillRegistration = async (page: Page) => {
  await page.locator('input:not([type=checkbox])').nth(0).fill('Amit Verma');
  await page.locator('input:not([type=checkbox])').nth(1).fill('9876544821');
  await page.locator('input[type=checkbox]').check();
};

const SCREENS: Screen[] = [
  { page: '/', address: ENTRY, shows: async (page) => expect(page.getByRole('link', { name: 'Get started' })).toBeVisible() },
  { page: '/register', address: '/register?dealerToken=ux', shows: async (page) => { await fillRegistration(page); await expect(page.getByRole('button', { name: 'Send code' })).toBeEnabled(); } },
  { page: '/consent', address: '/consent?dealerToken=ux', shows: text('Here is what we keep') },
  // The code screen is reached by the journey, as it needs a registration.
  { page: '/code', address: '/register?dealerToken=ux', shows: async (page) => { await fillRegistration(page); await page.getByRole('button', { name: 'Send code' }).click(); await expect(page.locator('.cx-otp-box').first()).toBeVisible(); } },
  { page: '/home', address: '/home', signedIn: true, shows: text('Awareness') },
  { page: '/learn/[stage]/[lesson]', address: '/learn/s2/s2p1', signedIn: true, shows: text('Your brakes') },
  { page: '/learn/[stage]/complete', address: '/learn/s1/complete', signedIn: true, shows: async (page) => expect(page.locator('.cx-stage-row').nth(2)).toBeVisible() },
  { page: '/menu', address: '/menu', signedIn: true, shows: text('11%') },
  { page: '/assessment', address: '/assessment', signedIn: true, shows: text('Coming soon') },
  { page: '/coming-soon', address: '/coming-soon?feature=quiz', signedIn: true, shows: text('Coming soon') },
  { page: '/ended', address: '/menu', signedIn: true, shows: async (page) => {
    await page.getByText('11%').waitFor();
    await page.getByRole('button', { name: /Exit session/ }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Exit session' }).click();
    await expect(page.getByText('Thank you, Amit.', { exact: false })).toBeVisible();
  } },
  // The review page exists only in a review build.
  { page: '/review/states', address: '/review/states', status: 404, shows: text('Page not found') },
  { page: null, address: '/no-such-page', status: 404, shows: text('Page not found') },
];

const APP = path.join(__dirname, '..', '..', 'src', 'app');
const pageFiles = () => (readdirSync(APP, { recursive: true }) as string[]).filter((file) => /(^|[\\/])page\.tsx$/.test(file));

test('every page file has an entry in the production check', () => {
  expect(listProblems(pageFiles(), SCREENS.flatMap((s) => (s.page ? [s.page] : [])))).toEqual([]);
});

test('two requests get different nonces', async ({ request }) => {
  const [first, second] = [await request.get('/'), await request.get('/')];
  expect(nonceRepeatProblems(first.headers()['content-security-policy'], second.headers()['content-security-policy'])).toEqual([]);
});

/** Collects what is refused and what is wrong with each page response, over every page the screen's steps load. */
async function watch(page: Page) {
  const problems = new Set<string>();
  const documents: Promise<void>[] = [];
  await page.exposeBinding('__refused', (_source, what: string) => void problems.add(`refused by the policy: ${what}`));
  await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (event) => {
    (window as unknown as { __refused: (what: string) => void }).__refused(`${event.effectiveDirective} ${new URL(event.blockedURI, location.href).pathname.split('/')[1] ?? ''}`);
  }));
  page.on('pageerror', (error) => problems.add(`page error: ${error.message.slice(0, 120)}`));
  const check = async (response: Response) => {
    const headers = response.headers();
    const at = new URL(response.url()).pathname;
    const nonce = nonceOf(headers['content-security-policy'] ?? '');
    const found = [...policyProblems(headers['content-security-policy']), ...cacheProblems(headers['cache-control'])];
    // The body of a page that was left at once is gone; its headers are still checked.
    const html = await response.text().catch(() => null);
    if (html !== null && nonce) found.push(...scriptProblems(html, nonce));
    for (const problem of found) problems.add(`${at}: ${problem}`);
  };
  page.on('response', (response) => {
    if (response.request().resourceType() === 'document' && (response.status() < 300 || response.status() >= 400)) documents.push(check(response));
  });
  return async () => { await Promise.all(documents); return [...problems]; };
}

const reactStarted = (page: Page) => page.evaluate(() => [...document.querySelectorAll('body *')].some((el) => Object.keys(el).some((key) => key.startsWith('__react'))));

for (const screen of SCREENS) {
  test(`production screen ${screen.page ?? 'unknown address'}`, async ({ page }) => {
    page.setDefaultTimeout(8_000);
    const found = await watch(page);
    await mockApi(page);
    let failed: string | null = null;
    try {
      if (screen.signedIn) await signIn(page);
      const response = await page.goto(screen.address);
      expect(response?.status()).toBe(screen.status ?? 200);
      await screen.shows(page);
      await page.waitForLoadState('networkidle');
      expect(await reactStarted(page), 'React has started').toBe(true);
    } catch (error) {
      failed = (error as Error).message.split('\n')[0] ?? 'failed';
    }
    expect({ problems: await found(), screen: failed }).toEqual({ problems: [], screen: null });
  });
}
