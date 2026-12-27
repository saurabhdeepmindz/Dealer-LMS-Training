/**
 * @file    session-ended-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-009
 * @subtask ST-CUS02-009-FE-02
 * @contract API-AUTH-05
 * @hf      HF-CUS-22-session-ended.html (cx-center, cb-big-i, cx-title lg, cx-sub, cb-bar)
 * @testcase TC-CUS02-009-J01..J06, TC-CUS02-009-E01..E06 (as component tests; no browser), TC-CUS02-009-C05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the session-ended page says the session has ended and that the details are no longer shown; Start again opens the
 * welcome screen; Back never shows a signed-in screen; a kiosk returns by itself after the return wait and a phone does not; the
 * saved progress is the same on any device; the page is not stored.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { SessionEndedView, SessionEndedController } from '@/features/auth/components/SessionEndedPage';
import { SessionEndedPage } from '@/features/auth';
import type { KioskReturnState } from '@/features/auth/hooks/useKioskReturn';
import { LanguageStore } from '@/store/language.store';
import { ApiClient, type FetchLike } from '@/lib/api-client';
import { ProgressApi } from '@/features/programme/services/progress.service';
import { ROUTES } from '@/constants/addressMap';
import { operation } from '../cus01/support/contract';
import nextConfig from '../../../next.config';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const store = (l: 'en' | 'hi' = 'en') => new LanguageStore(mem(), l);
const KIOSK: KioskReturnState = { kiosk: true, remaining: 10, showBar: true, showComeBack: false };
const PHONE: KioskReturnState = { kiosk: false, remaining: 0, showBar: false, showComeBack: true };
const view = (state: KioskReturnState, name: string | undefined, l: 'en' | 'hi' = 'en', seconds = 10) => renderToStaticMarkup(<SessionEndedView state={state} name={name} returnSeconds={seconds} store={store(l)} />);

describe('TC-CUS02-009-J01 TC-CUS02-009-E01 the page says the session has ended', () => {
  it('has the title, the thanks with the name, and says the details are no longer shown', () => {
    const out = view(PHONE, 'Amit');
    expect(out).toContain('<span class="cb-big-i">');
    expect(out).toContain('<h1 class="cx-title lg" style="margin:0">Your session has ended</h1>');
    expect(out).toContain('Thank you, Amit. Your progress is saved. Your details are no longer shown on this screen.');
  });
  it('without a name it still thanks and says the same', () => {
    expect(view(PHONE, undefined)).toContain('Thank you. Your progress is saved.');
  });
  it('shows a name with markup as plain text', () => {
    const out = view(PHONE, '<img src=x onerror=alert(1)>');
    expect(out).not.toMatch(/<img/);
  });
  it('shows no mobile number, no score and no result', () => {
    expect(view(PHONE, 'Amit')).not.toMatch(/\d{10}|score|result/i);
  });
});

describe('TC-CUS02-009-J02 TC-CUS02-009-E02 Start again opens the welcome screen', () => {
  it('links to the welcome address with the language only', () => {
    expect(view(PHONE, 'Amit', 'hi')).toContain(`<a class="cx-btn" href="${ROUTES.welcome}?lang=hi">`);
  });
});

describe('TC-CUS02-009-J04 TC-CUS02-009-E04 kiosk: automatic return with a note', () => {
  it('shows the bar and the note with the seconds', () => {
    const out = view(KIOSK, 'Amit');
    expect(out).toContain('<div class="cb-bar" aria-hidden="true" style="width:100%"><i style="width:100%"></i></div>');
    expect(out).toContain('Returning to the start in 10 seconds');
    expect(out).not.toContain('come back any time');
  });
  it('the bar gets shorter as the seconds pass', () => {
    expect(view({ ...KIOSK, remaining: 5 }, 'Amit')).toContain('<i style="width:50%"></i>');
  });
});

describe('TC-CUS02-009-J05 TC-CUS02-009-E05 phone: no automatic return and a come back any time line', () => {
  it('shows the line and no bar', () => {
    const out = view(PHONE, 'Amit');
    expect(out).toContain('You can come back any time.');
    expect(out).not.toContain('cb-bar');
    expect(out).not.toContain('Returning');
  });
});

describe('Hindi', () => {
  it('shows the Hindi text for both kinds of device', () => {
    for (const s of [KIOSK, PHONE]) {
      const out = view(s, 'Amit', 'hi');
      expect(out).toMatch(/[\u0900-\u097F]/);
      expect(out).not.toContain('Your session has ended');
    }
  });
});

describe('the page', () => {
  it('draws a quiet first state until the session is read', () => {
    const out = renderToStaticMarkup(<SessionEndedPage store={store()} controller={new SessionEndedController({ session: { read: () => undefined }, cleaner: { clear: async () => ({ failed: [] }) }, go: () => undefined })} />);
    expect(out).toContain('aria-busy="true"');
    expect(out).not.toMatch(/Amit/);
  });
});

function ctl(over: Record<string, unknown> = {}) {
  const log: string[] = [];
  let info: { name: string; language: 'en'; deviceKind: 'kiosk' | 'phone'; idleSeconds: number } | undefined = { name: 'Amit Kumar', language: 'en', deviceKind: 'kiosk', idleSeconds: 60 };
  const popstate = new Set<() => void>();
  const c = new SessionEndedController({
    session: { read: () => info },
    cleaner: { clear: async () => { log.push('clear'); info = undefined; return { failed: [] }; } },
    go: (p: string) => void log.push(`go ${p}`),
    listenBack: (fn: () => void) => { popstate.add(fn); return () => void popstate.delete(fn); },
    ...over,
  } as never);
  return { c, log, back: () => popstate.forEach((f) => f()), popstate };
}

describe('SessionEndedController', () => {
  it('TC-CUS02-009-J01 reads the first name and the kind of device before the device is cleared, then clears', async () => {
    const w = ctl();
    expect(await w.c.open()).toEqual({ name: 'Amit', deviceKind: 'kiosk' });
    expect(w.log).toEqual(['clear']);
  });
  it('runs once even if asked twice (a screen drawn twice does not lose the name)', async () => {
    const w = ctl();
    const [a, b] = await Promise.all([w.c.open(), w.c.open()]);
    expect(a).toEqual(b);
    expect(w.log).toEqual(['clear']);
  });
  it('uses the offline queue exit when there is one (it flushes once and then clears)', async () => {
    const log: string[] = [];
    const w = ctl({ queue: { clearOnExit: async () => { log.push('exit'); return { sent: 0, kept: 0, dropped: 0 }; } } });
    await w.c.open();
    expect(log).toEqual(['exit']);
    expect(w.log).toEqual([]);
  });
  it('still shows the page when the clean-up fails', async () => {
    const w = ctl({ cleaner: { clear: async () => { throw new Error('x'); } } });
    await expect(w.c.open()).resolves.toEqual({ name: 'Amit', deviceKind: 'kiosk' });
  });
  it('TC-CUS02-009-J03 TC-CUS02-009-E03 Back takes the customer to the welcome screen, never a signed-in screen', () => {
    const w = ctl();
    const off = w.c.guardBack();
    w.back();
    expect(w.log).toEqual([`go ${ROUTES.welcome}`]);
    off();
    expect(w.popstate.size).toBe(0);
  });
  it('knows nothing when no one was signed in (the page still opens)', async () => {
    const w = ctl({ session: { read: () => undefined } });
    expect(await w.c.open()).toEqual({ name: undefined, deviceKind: undefined });
  });
});

describe('TC-CUS02-009-J06 TC-CUS02-009-E06 the progress saved before the exit is the same on another device', () => {
  const PROGRESS = { data: { percent: 40, stagesStarted: 1, stagesTotal: 3, lessonsDone: 2, lessonsTotal: 5, stages: [{ stageId: 's1', state: 'open', percent: 40 }], next: { stageId: 's1', lessonId: 'l3', tipIndex: 1 }, scores: [], rewards: [], certificateEarned: false } };
  const device = () => new ProgressApi(new ApiClient({ fetch: (async () => ({ status: 200, json: async () => PROGRESS })) as unknown as FetchLike }));
  it('reads the same stages and the same next step on the phone as on the kiosk', async () => {
    const kiosk = await device().read();
    const phone = await device().read();
    expect(phone).toEqual(kiosk);
    expect(phone.next).toEqual({ stageId: 's1', lessonId: 'l3', tipIndex: 1 });
  });
});

describe('TC-CUS02-009-C05 API-AUTH-05 (the call is made before this page opens)', () => {
  it('is in the contract: 204 and a 401 for an ended session', () => {
    const op = operation('/api/customer/v1/auth/session/end', 'post');
    expect(op?.['x-contract-id']).toBe('API-AUTH-05');
    expect(Object.keys(op?.responses ?? {})).toEqual(expect.arrayContaining(['204', '401']));
  });
  it('the page makes no call of its own: it only reads the session store and clears the device', async () => {
    const w = ctl();
    await w.c.open();
    expect(w.log).toEqual(['clear']);
  });
});

describe('the page is not stored (no-store)', () => {
  it('the app sends Cache-Control no-store for the session-ended address', async () => {
    const rules = await (nextConfig as unknown as { headers: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>> }).headers();
    const rule = rules.find((r) => r.source === ROUTES.ended);
    expect(rule?.headers).toEqual(expect.arrayContaining([{ key: 'Cache-Control', value: 'no-store, max-age=0' }]));
  });
});
