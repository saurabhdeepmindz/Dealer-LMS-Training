/**
 * @file    screens-read-through-cache.spec.tsx
 * @module  Tests (structure)
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: the text rules (state-libraries.spec.ts) read the code; this check watches it run. Every screen is drawn in a
 * browser-like page (jsdom) with a fetch that notes each request, and what the screen lets the customer do is done. A request
 * fails the check when no query or mutation of the cache with the key of that address is running behind it.
 */
import { JSDOM } from 'jsdom';
import type { ReactElement } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

let path = '/';
vi.mock('next/navigation', () => {
  const router = { push: () => undefined, replace: () => undefined, prefetch: () => undefined, back: () => undefined, refresh: () => undefined };
  return { usePathname: () => path, useRouter: () => router, useSearchParams: () => new URLSearchParams() };
});

const page = new JSDOM('<!doctype html><html lang="en"><body></body></html>', { url: 'https://localhost:3000/', pretendToBeVisual: true });
const BROWSER = ['window', 'document', 'navigator', 'location', 'history', 'sessionStorage', 'localStorage', 'HTMLElement', 'HTMLInputElement', 'Node', 'Element', 'Event', 'MouseEvent', 'KeyboardEvent', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'] as const;
for (const name of BROWSER) Object.defineProperty(globalThis, name, { configurable: true, writable: true, value: name === 'window' ? page.window : (page.window as unknown as Record<string, unknown>)[name] });
page.window.matchMedia ??= ((query: string) => ({ matches: false, media: query, addEventListener: () => undefined, removeEventListener: () => undefined })) as never;

/** The key a request must run under, by method and address after /api/customer/v1/. The first line that matches counts. */
const KEYS: ReadonlyArray<readonly [RegExp, ReadonlyArray<readonly string[]>]> = [
  [/^GET auth\/entry/, [['auth', 'entry']]],
  [/^GET auth\/consent-notice/, [['auth', 'consent-notice'], ['auth', 'consent-full-text']]],
  [/^POST auth\/register/, [['auth', 'register']]],
  [/^POST auth\/code\/request/, [['auth', 'request']]],
  [/^POST auth\/code\/verify/, [['auth', 'verify']]],
  [/^\w+ auth\/profile\/language/, [['auth', 'save-language']]],
  [/^GET auth\/session/, [['auth', 'session']]],
  [/^\w+ auth\/session/, [['auth', 'session', 'end']]],
  [/^GET programme\/progress/, [['programme', 'progress']]],
  [/^GET programme\/vehicle-models/, [['programme', 'vehicle-models']]],
  [/^GET programme\/lessons\//, [['programme', 'lesson'], ['programme', 'check-model']]],
  [/^(PUT|POST) programme\/lessons\//, [['programme', 'save-tip']]],
  [/^GET programme\/stages\//, [['programme', 'stage-completion']]],
  [/^GET programme$/, [['programme', 'programme']]],
];

const stage = (stageId: string, name: string, order: number) => ({ stageId, name, order, hidden: false, minutes: 5, parts: [{ partId: `${stageId}p1`, name: `${name} 1`, order: 1 }] });
const PROGRAMME = { version: 1, unlockInOrder: true, modules: [], stages: [stage('s1', 'Awareness', 1), stage('s2', 'Education', 2)] };
const PROGRESS = { percent: 0, stagesStarted: 1, stagesTotal: 2, lessonsDone: 0, lessonsTotal: 2, certificateEarned: false, stages: [{ stageId: 's1', state: 'open', percent: 0 }, { stageId: 's2', state: 'locked', percent: 0 }], next: { stageId: 's1', lessonId: 's1p1', tipIndex: 0 } };
const TENANT = { programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', ownerName: 'Owner', languages: ['en', 'hi'] };
const NOTICE = { noticeVersion: 't-1', language: 'en', summary: 'What we keep.', choices: [{ key: 'learningRecord', required: true, label: 'My learning record', text: 'Keep it.' }], neverKept: 'Nothing else.', fullText: 'Full text.' };
const SESSION = { name: 'Test Customer', language: 'en', idleSeconds: 3600, noticeSeconds: 20, deviceKind: 'phone' };
const tip = (index: number) => ({ index, kind: 'tip', heading: 'Heading', text: 'Text', usedLanguage: 'en', pictureAddress: null, pictureAlt: 'A rider', aiGenerated: false, clipAddress: null, readAloud: false, state: 'not_started' });
const LESSON = { lessonId: 's1p1', stageId: 's1', name: 'Awareness', language: 'en', complete: false, rewardLink: null, tipCount: 2, tips: [tip(0), tip(1)], vehicle: null };
const BIKE = { ...LESSON, vehicle: { general: true, modelId: null, points: [] } };
const MODELS = { models: [{ modelId: 'm1', name: 'Test model', covered: true }], nextCursor: null };
const COMPLETION = { stageId: 's1', order: 1, tipsSeen: 2, tipsTotal: 2, stages: [{ stageId: 's1', name: 'Awareness', state: 'done' }, { stageId: 's2', name: 'Education', state: 'open' }], next: { kind: 'stage', stageId: 's2', label: 'Next' }, assistant: { firstName: 'Test' } };

let lesson: unknown = LESSON;
function answer(request: string): unknown {
  if (request.startsWith('GET auth/entry')) return { state: 'ACTIVE', language: 'en', dealer: { name: 'Test Motors' }, tenant: TENANT };
  if (request.startsWith('GET auth/consent-notice')) return NOTICE;
  if (request.startsWith('POST auth/register')) return { registrationId: 'r1', alreadyRegistered: false };
  if (request.startsWith('POST auth/code/request')) return { resendAfterSeconds: 0, maskedMobile: '+91 98XXXX0000' };
  if (request.startsWith('POST auth/code/verify')) return { customerId: 'c1', ...SESSION };
  if (request.startsWith('GET auth/session')) return SESSION;
  if (request.startsWith('GET programme/progress')) return PROGRESS;
  if (request.startsWith('GET programme/vehicle-models')) return MODELS;
  if (request.startsWith('GET programme/lessons/')) return lesson;
  if (request.startsWith('GET programme/stages/')) return COMPLETION;
  if (/^(PUT|POST) programme\/lessons\//.test(request)) return { percent: 50 };
  if (request === 'GET programme') return PROGRAMME;
  return { language: 'hi' };
}

interface Sent { readonly request: string; readonly keys: ReadonlyArray<readonly unknown[]> }
const sent: Sent[] = [];
const running: Array<() => ReadonlyArray<readonly unknown[]>> = [];

/** A request is accounted for when a read or a save with the key of its address is running. */
const accounted = ({ request, keys }: Sent): boolean => {
  const wanted = KEYS.find(([address]) => address.test(request))?.[1] ?? [];
  return wanted.some((prefix) => keys.some((key) => prefix.every((part, i) => key[i] === part)));
};

globalThis.fetch = (async (url: string, init: { method: string }) => {
  const at = new URL(url, 'https://localhost:3000').pathname.replace('/api/customer/v1/', '');
  const request = `${init.method} ${at}`;
  sent.push({ request, keys: running.flatMap((read) => read()) });
  return { status: 200, json: async () => ({ data: answer(request) }), headers: { get: () => null } };
}) as never;

type Draw = (element: ReactElement) => Promise<void>;
let draw: Draw;
let unmount: () => void = () => undefined;
let screens: typeof import('@/features/auth') & typeof import('@/features/programme');
let draft: typeof import('@/store/registration-draft.store')['registrationDraftStore'];
let clearCache: () => void;
let english: () => void;

beforeAll(async () => {
  const { createRoot } = await import('react-dom/client');
  const { QueryClientProvider } = await import('@tanstack/react-query');
  const { getQueryClient, clearQueryCache } = await import('@/lib/query-client');
  screens = { ...(await import('@/features/auth')), ...(await import('@/features/programme')) };
  draft = (await import('@/store/registration-draft.store')).registrationDraftStore;
  const client = getQueryClient();
  running.push(
    () => client.getQueryCache().getAll().filter((q) => q.state.fetchStatus === 'fetching').map((q) => q.queryKey),
    () => client.getMutationCache().getAll().filter((m) => m.state.status === 'pending' && m.options.mutationKey).map((m) => m.options.mutationKey ?? []),
  );
  clearCache = () => clearQueryCache(client);
  const { languageStore } = await import('@/store/language.store');
  english = () => { languageStore.set('en'); };
  draw = async (element) => {
    const root = createRoot(document.body.appendChild(document.createElement('div')));
    unmount = () => root.unmount();
    root.render(<QueryClientProvider client={client}>{element}</QueryClientProvider>);
  };
});

afterEach(() => {
  unmount();
  clearCache();
  english();
  draft.clear();
  sessionStorage.clear();
  document.body.innerHTML = '';
  sent.length = 0;
  lesson = LESSON;
});

const until = <T,>(found: () => T | null | undefined | false): Promise<T> => vi.waitFor(() => {
  const value = found();
  if (!value) throw new Error(`not on the screen yet: ${document.body.textContent?.slice(0, 300)}; sent ${sent.map((s) => s.request).join(', ')}`);
  return value;
}, { timeout: 5000, interval: 10 });
const asked = (start: string) => until(() => sent.some((s) => s.request.startsWith(start)));
const control = (words: RegExp) => until(() => [...document.querySelectorAll<HTMLElement>('button, a, [role="button"]')].find((e) => words.test(e.textContent ?? '') && !(e as HTMLButtonElement).disabled));
const click = async (words: RegExp) => (await control(words)).click();
const type = (input: Element, value: string) => {
  Object.getOwnPropertyDescriptor(page.window.HTMLInputElement.prototype, 'value')!.set!.call(input, value);
  input.dispatchEvent(new page.window.Event('input', { bubbles: true }));
};

/** What was asked, and of that what nothing in the cache accounts for. */
const check = (...expected: string[]) => {
  for (const start of expected) expect(sent.map((s) => s.request).join('\n')).toContain(start);
  expect(sent.filter((s) => !accounted(s)).map((s) => s.request)).toEqual([]);
};

describe('every request of a screen runs under its key in the data cache', () => {
  it('the check itself fails on a request made by hand', async () => {
    await fetch('/api/customer/v1/programme/progress', { method: 'GET' });
    expect(sent.filter((s) => !accounted(s))).toHaveLength(1);
  });

  it('Welcome', async () => {
    path = '/';
    await draw(<screens.WelcomePage dealerToken="t" />);
    await asked('GET auth/entry');
    check('GET auth/entry');
  });

  it('Registration: the screen, and Send code', async () => {
    path = '/register';
    await draw(<screens.RegisterPage dealerToken="t" />);
    const [name, mobile] = await until(() => { const inputs = document.querySelectorAll('input:not([type=checkbox])'); return inputs.length >= 2 && inputs; }).then((i) => [...i]);
    type(name, 'Test Customer');
    type(mobile, '9000000000');
    document.querySelector<HTMLInputElement>('input[type=checkbox]')!.click();
    await click(/send code/i);
    await asked('POST auth/code/request');
    check('POST auth/register', 'POST auth/code/request');
  });

  it('Consent notice', async () => {
    path = '/consent';
    await draw(<screens.ConsentPage dealerToken="t" />);
    await asked('GET auth/consent-notice');
    check('GET auth/consent-notice');
  });

  it('Code: Verify', async () => {
    path = '/code';
    draft.save({ name: 'Test Customer', mobile: '9000000000', agreed: true, registrationId: 'r1', maskedMobile: '+91 98XXXX0000', resendAfterSeconds: 0 });
    await draw(<screens.CodePage dealerToken="t" />);
    const boxes = await until(() => { const all = document.querySelectorAll('.cx-otp-box'); return all.length === 6 && all; });
    boxes.forEach((box, i) => type(box, String(i + 1)));
    await click(/^verify$/i);
    await asked('POST auth/code/verify');
    check('POST auth/code/verify', 'GET auth/entry');
  });

  it('Home, inside the frame of a signed-in screen', async () => {
    path = '/home';
    await draw(<screens.IdleGuard><screens.HomePage /></screens.IdleGuard>);
    await asked('GET programme/progress');
    await asked('GET auth/session');
    await until(() => document.body.textContent?.includes('Awareness'));
    check('GET programme', 'GET programme/progress', 'GET auth/session');
  });

  it('Menu: the screen, the change of language and Exit session', async () => {
    path = '/menu';
    await draw(<screens.IdleGuard><screens.MenuPage /></screens.IdleGuard>);
    await asked('GET auth/session');
    await asked('GET programme/progress');
    await click(/हिन्दी/);
    await until(() => sent.some((s) => s.request.endsWith('auth/profile/language')));
    // the menu asks before it ends the session: the row, then the button of the question
    await click(/सत्र समाप्त करें|exit session/i);
    const confirm = await until(() => [...document.querySelectorAll<HTMLButtonElement>('button')].filter((b) => /सत्र समाप्त करें|exit session/i.test(b.textContent ?? '')).at(-1));
    confirm.click();
    await until(() => sent.some((s) => /^(?!GET)\w+ auth\/session/.test(s.request)));
    check('GET auth/session', 'GET programme/progress', 'auth/profile/language', 'auth/session');
  });

  it('Lesson tip: the screen and Next', async () => {
    path = '/learn/s1/s1p1';
    await draw(<screens.LessonTipPage stageId="s1" lessonId="s1p1" />);
    await click(/^continue$/i);
    await until(() => sent.some((s) => /^(PUT|POST) programme\/lessons\//.test(s.request)));
    check('GET programme/lessons/s1p1', 'programme/lessons/s1p1');
  });

  it('Lesson tip with the vehicle: the list of models', async () => {
    path = '/learn/s1/s1p1';
    lesson = BIKE;
    await draw(<screens.LessonTipPage stageId="s1" lessonId="s1p1" />);
    await asked('GET programme/vehicle-models');
    check('GET programme/lessons/s1p1', 'GET programme/vehicle-models');
  });

  it('Stage complete', async () => {
    path = '/learn/s1/complete';
    await draw(<screens.StageCompletePage stageId="s1" />);
    await asked('GET programme/stages/');
    await asked('GET programme');
    check('GET programme/stages/', 'GET programme');
  });

  it('Session ended', async () => {
    path = '/ended';
    await draw(<screens.SessionEndedPage />);
    await until(() => document.body.textContent);
    check();
  });
});
