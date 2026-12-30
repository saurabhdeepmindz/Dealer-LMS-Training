/**
 * @file    session-end-clearing.spec.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 * @owasp   A07
 *
 * In plain words: on a shared phone or kiosk nothing of one customer is left for the next one. Every end of a session clears the
 * data cache (queries and sent saves) and the stores, and an answer that arrives afterwards is not kept.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { clearQueryCache, getQueryClient, sendThroughCache } from '@/lib/query-client';
import { ROUTES } from '@/constants/addressMap';
import { CodeFlow } from '@/features/auth/components/CodePage/CodePage';
import { SessionEndedController } from '@/features/auth/components/SessionEndedPage/SessionEndedPage';
import { IdleTimer } from '@/features/auth/hooks/useIdleTimer';
import { KioskReturn } from '@/features/auth/hooks/useKioskReturn';
import { forgetAfterSave, programmeKeys } from '@/features/programme/hooks/programme.keys';
import { DeviceDataCleaner } from '@/features/auth/utils/device-data-cleaner';
import { ExitSession, appExitParts } from '@/features/auth/hooks/useExitSession';
import { SessionExpiredHandler } from '@/lib/session-expired-handler';
import { ApiError } from '@/lib/api-client';
import { guideCardStore } from '@/store/guide-card.store';
import { sessionStore } from '@/store/session.store';
import { registrationDraftStore } from '@/store/registration-draft.store';

const bag = () => {
  const m = new Map<string, string>();
  return { get length() { return m.size; }, key: (i: number) => [...m.keys()][i] ?? null, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
};
const tick = () => new Promise<void>((r) => setTimeout(r, 5));

/** The browser of a kiosk: one window object, so the app's one cache is used, as on a real page. */
function browser(): void {
  vi.stubGlobal('window', { localStorage: bag(), sessionStorage: bag(), history: { replaceState: () => undefined }, location: { pathname: '/menu' }, addEventListener: () => undefined, removeEventListener: () => undefined });
}
async function fillAsCustomerA(): Promise<void> {
  const cache = getQueryClient();
  cache.setQueryData(['programme', 'progress', 'en'], { percent: 40 });
  cache.setQueryData(['auth', 'session'], { name: 'Customer A' });
  await sendThroughCache(cache, ['auth', 'register'], async () => ({ registrationId: 'r-1' }));
  sessionStore.set({ name: 'Customer A', language: 'en', deviceKind: 'kiosk', idleSeconds: 60 });
  registrationDraftStore.save({ name: 'Customer A', mobile: '9000000000' });
  guideCardStore.setSound(false);
  guideCardStore.setExpanded(true);
}
function expectNothingOfA(): void {
  const cache = getQueryClient();
  expect(cache.getQueryCache().getAll()).toEqual([]);
  expect(cache.getMutationCache().getAll()).toEqual([]);
  expect(sessionStore.read()).toBeUndefined();
  expect(registrationDraftStore.read()).toBeUndefined();
  expect(guideCardStore.snapshot()).toMatchObject({ sound: true, expanded: false });
}
afterEach(() => vi.unstubAllGlobals());

describe('the data cache and the stores are cleared at every end of a session', () => {
  it('the cleaner of the device clears them all', async () => {
    browser();
    await fillAsCustomerA();
    expect(await new DeviceDataCleaner().clear()).toEqual({ failed: [] });
    expectNothingOfA();
  });
  it('an answer that arrives after the clearing does not enter the cache', async () => {
    browser();
    let answer: (v: unknown) => void = () => undefined;
    const cache = getQueryClient();
    const reading = cache.fetchQuery({ queryKey: ['programme', 'progress', 'en'], queryFn: () => new Promise((r) => { answer = r; }) }).catch(() => undefined);
    await new DeviceDataCleaner().clear();
    answer({ percent: 40 });
    await reading;
    await tick();
    expect(cache.getQueryCache().getAll()).toEqual([]);
  });
  it('sign-out clears the cache before the Session ended page opens, online', async () => {
    browser();
    await fillAsCustomerA();
    const seen: number[] = [];
    const parts = appExitParts(() => seen.push(getQueryClient().getQueryCache().getAll().length));
    await new ExitSession({ ...parts, api: { end: async () => undefined } }).exit();
    expect(seen).toEqual([0]);
  });
  it('sign-out and idle end without a network clear everything', async () => {
    browser();
    await fillAsCustomerA();
    await new ExitSession({ api: { end: async () => { throw new ApiError(0, 'NETWORK', 'x'); } }, cleaner: new DeviceDataCleaner(), go: () => undefined, connection: { online: () => false, onChange: () => () => undefined } }).exit();
    expectNothingOfA();
  });
  it('a session the server refuses clears everything before Session ended opens', async () => {
    browser();
    await fillAsCustomerA();
    await new Promise<void>((done) => new SessionExpiredHandler({ cleaner: new DeviceDataCleaner(), go: () => done(), currentPath: () => '/home' }).handle());
    expectNothingOfA();
  });
  it('idle end with a network saves, ends and clears the cache before Session ended opens', async () => {
    browser();
    await fillAsCustomerA();
    const seen: number[] = [];
    const exit = new ExitSession({ ...appExitParts(() => seen.push(getQueryClient().getQueryCache().getAll().length)), api: { end: async () => undefined } });
    const timer = new IdleTimer({ exit: () => exit.exit(), refetch: async () => undefined, expired: { handle: () => undefined }, cleaner: new DeviceDataCleaner(), connection: { online: () => true } });
    await timer.exitNow();
    expect(seen).toEqual([0]);
  });
  it('idle end without a network clears the device before anything is sent', async () => {
    browser();
    await fillAsCustomerA();
    let checked = false;
    const timer = new IdleTimer({ exit: async () => { expectNothingOfA(); checked = true; }, refetch: async () => undefined, expired: { handle: () => undefined }, cleaner: new DeviceDataCleaner(), connection: { online: () => false } });
    await timer.exitNow();
    expect(checked).toBe(true);
  });
  it('a kiosk has nothing of the customer left when it returns to Welcome', async () => {
    browser();
    await fillAsCustomerA();
    const opened = await new SessionEndedController({ session: sessionStore, cleaner: new DeviceDataCleaner(), go: () => undefined }).open();
    expect(opened).toEqual({ name: 'Customer', deviceKind: 'kiosk' });
    let tick: () => void = () => undefined;
    let now = 0;
    const went: string[] = [];
    const kiosk = new KioskReturn({ deviceKind: opened.deviceKind, seconds: 1, scheduler: { now: () => now, every: (fn) => { tick = fn; return 1; }, cancel: () => undefined }, go: (path) => { expectNothingOfA(); went.push(path); } });
    kiosk.start();
    now = 2000;
    tick();
    expect(went).toEqual([ROUTES.welcome]);
  });
  it('a new sign-in on the device starts with an empty cache, before the first screen is opened', async () => {
    browser();
    await fillAsCustomerA();
    const seen: number[] = [];
    const flow = new CodeFlow({
      verify: { submit: async () => ({ kind: 'signed-in', answer: { customerId: 'c-2', name: 'Customer B', language: 'en', idleSeconds: 60, deviceKind: 'kiosk' } }) },
      codes: { send: async () => ({ kind: 'failed' }) },
      profile: { saveLanguage: async () => ({ language: 'en' }) },
      cache: { clear: () => clearQueryCache() },
      session: sessionStore,
      draft: registrationDraftStore,
      go: () => seen.push(getQueryClient().getQueryCache().getAll().length),
      language: () => 'en',
    });
    flow.setCode('123456');
    await flow.submit();
    expect(seen).toEqual([0]);
  });
});

describe('after a saved tip', () => {
  it('what was read of progress, lessons and stage completion is forgotten; the programme is kept', () => {
    browser();
    const cache = getQueryClient();
    cache.clear();
    const keys = [programmeKeys.programme('en'), programmeKeys.progress('en'), programmeKeys.lesson('l-1'), programmeKeys.stageCompletion('s-1')];
    keys.forEach((key) => cache.setQueryData(key, {}));
    forgetAfterSave(cache);
    expect(cache.getQueryCache().getAll().map((q) => q.queryKey)).toEqual([programmeKeys.programme('en')]);
  });
});
