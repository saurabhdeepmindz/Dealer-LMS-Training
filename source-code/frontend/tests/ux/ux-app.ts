/**
 * @file    ux-app.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * Brings the application into the states of the HF pages. In plain words: answers the API calls of the screens with the words
 * of the mock-ups (no back end is needed) and walks the customer journey by clicking, so that what is lost on a page change shows.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, type Page } from '@playwright/test';
import { HF_ROOT } from './ux-compare';

export const ENTRY = '/?dealerToken=ux';

const stage = (stageId: string, name: string, order: number, parts: string[]) => ({
  stageId, name, order, hidden: false, minutes: 5, parts: parts.map((p, i) => ({ partId: `${stageId}p${i + 1}`, name: p, order: i + 1 })),
});
const PROGRAMME = {
  version: 1, unlockInOrder: true, modules: [],
  stages: [
    stage('s1', 'Awareness', 1, ['Safety tips', 'Helmet tips', "My vehicle's safety"]),
    stage('s2', 'Education', 2, ['Family story', 'Hazard scenarios', 'Reaction and stopping distance']),
    stage('s3', 'Assessment', 3, ['Quiz', 'Your result', 'Certificate']),
  ],
};
const PROGRESS = {
  percent: 11, stagesStarted: 1, stagesTotal: 3, lessonsDone: 1, lessonsTotal: 9, certificateEarned: false,
  stages: [{ stageId: 's1', state: 'open', percent: 33 }, { stageId: 's2', state: 'locked', percent: 0 }, { stageId: 's3', state: 'locked', percent: 0 }],
  next: { stageId: 's1', lessonId: 's1p1', tipIndex: 0 },
};
const NOTICE = {
  noticeVersion: 'ux-1', language: 'en', summary: 'Here is what we keep and why, in a few lines. You can read the full text below.',
  choices: [
    { key: 'learningRecord', required: true, label: 'My learning record', text: 'Keep my name, mobile number, progress and scores so I can finish the programme and get my certificate.' },
    { key: 'messages', required: false, label: 'Messages', text: 'Send me messages about my progress and certificate.' },
    { key: 'improveLessons', required: false, label: 'Improve the lessons', text: 'Use my answers, without my name, to improve the lessons.' },
  ],
  neverKept: 'We keep nothing about children, no Aadhaar number, and no face or voice recordings.',
  fullText: 'The full text of the notice.',
};

const tips = (count: number, heading: string, text: string, picture: string, aiGenerated: boolean) =>
  Array.from({ length: count }, (_, index) => ({ index, kind: 'tip', heading, text, usedLanguage: 'en', pictureAddress: null, pictureAlt: picture, aiGenerated, clipAddress: null, readAloud: false, state: 'not_started' }));

function lesson(id: string) {
  const bike = id.startsWith('s2');
  return {
    lessonId: id, stageId: bike ? 's2' : 's1', name: bike ? 'Education: know your bike' : 'Awareness', language: 'en', complete: false, rewardLink: null,
    tipCount: bike ? 4 : 5,
    tips: bike
      ? tips(4, 'Your brakes', 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.', 'Front brake and rear brake of the vehicle', false)
      : tips(5, 'Walk round it before you ride', 'Tyres firm and not worn, both brakes firm, lights, indicators and horn working, mirrors set, side-stand up. It takes less than a minute.', 'Rider crouching to check the front tyre', true),
    vehicle: bike ? { general: false, modelId: 'm1', name: 'Hero Splendor+', points: [{ id: '1', title: 'Front brake', note: 'Right handle.' }, { id: '2', title: 'Rear brake', note: 'Right foot.' }] } : null,
  };
}

/** The answers of API-PRG-06 for the three states of HF-CUS-08. */
const NAMES = ['Awareness', 'Education', 'Assessment'];
function completion(stageId: string) {
  const order = Number(stageId.slice(1));
  const states = ['done', order > 1 ? 'done' : 'open', order > 2 ? 'done' : order === 2 ? 'open' : 'locked'];
  const stages = NAMES.map((name, i) => ({ stageId: `s${i + 1}`, name, state: states[i] }));
  const seen = order === 1 ? 5 : 4;
  return {
    stageId, order, tipsSeen: seen, tipsTotal: seen, stages,
    next: order === 3 ? { kind: 'result', stageId, label: 'See your quiz result' } : { kind: order === 2 ? 'assessment' : 'stage', stageId: `s${order + 1}`, label: 'Next' },
    ...(order === 3 ? { result: { score: 8, passMark: 7, passed: true, total: 10 }, retake: false } : { assistant: { firstName: 'Amit' } }),
  };
}

const SESSION = { name: 'Amit', language: 'en', idleSeconds: 3600, noticeSeconds: 20, deviceKind: 'phone' };

/** Answers every API call of the screens. `session` changes the times, for the idle notice. */
export async function mockApi(page: Page, session: Partial<typeof SESSION> = {}, dealer = 'Singh Motors, Jaipur', device?: 'kiosk'): Promise<void> {
  const current = { ...SESSION, ...session };
  await page.route('**/api/customer/v1/**', async (route) => {
    const path = new URL(route.request().url()).pathname.replace('/api/customer/v1/', '');
    const ok = (data: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify({ data }) });
    if (path === 'auth/entry') return ok({ state: 'ACTIVE', language: 'en', dealer: { name: dealer }, ...(device ? { device } : {}), tenant: { programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', ownerName: 'Hero MotoCorp', languages: ['en', 'hi'] } });
    if (path === 'auth/consent-notice') return ok(NOTICE);
    if (path === 'auth/register') return ok({ registrationId: 'ux-registration', alreadyRegistered: false }, 201);
    if (path === 'auth/code/request') return ok({ resendAfterSeconds: 0, maskedMobile: '+91 98XXXX4821' });
    if (path === 'auth/code/verify') return ok({ customerId: 'ux-customer', ...current });
    if (path === 'auth/session') return ok(current);
    if (path === 'auth/profile/language') return ok({ language: 'en' });
    if (path === 'programme') return ok(PROGRAMME);
    if (path === 'programme/progress') return ok(PROGRESS);
    if (path.startsWith('programme/stages/')) return ok(completion(path.split('/')[2]));
    if (path.startsWith('programme/lessons/')) return ok(lesson(path.split('/')[2]));
    return route.fulfill({ status: 204 });
  });
}

/** Welcome, registration, code and sign-in, by clicking. Ends on the home screen. */
export async function signIn(page: Page): Promise<void> {
  await page.goto(ENTRY);
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.locator('input:not([type=checkbox])').nth(0).fill('Amit Verma');
  await page.locator('input:not([type=checkbox])').nth(1).fill('9876544821');
  await page.locator('input[type=checkbox]').check();
  await page.getByRole('button', { name: 'Send code' }).click();
  await page.locator('.cx-otp-box').first().waitFor();
  for (const [i, digit] of [...'123456'].entries()) await page.locator('.cx-otp-box').nth(i).fill(digit);
  await page.getByRole('button', { name: 'Verify' }).click();
  await expect(page).toHaveURL(/\/home/);
  await expect(page.getByText('Awareness').first()).toBeVisible();
}

/** Opens a mock-up page beside the application page, so that a check takes its expected value from the drawing itself. */
export async function openHf(page: Page, file: string): Promise<Page> {
  const hf = await page.context().newPage();
  await hf.goto(pathToFileURL(path.join(HF_ROOT, file)).href, { waitUntil: 'load' });
  return hf;
}

/** The shapes of an icon as the browser reads them, without the outer svg element. */
export const shape = (svg: Element) => [...svg.querySelectorAll('*')].map((e) => [e.tagName, ...[...e.attributes].map((a) => `${a.name}=${a.value}`)].join(' ')).join(' | ');
