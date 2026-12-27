/**
 * @file    customer-layout.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-008
 * @subtask ST-CUS02-008-FE-01
 * @tc      TC-CUS02-008-J01..J11, E01..E11 (component tests; no browser), C05, C06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the customer layout shows the Are you still there? notice over a neutral dimmed copy after the quiet time of the session (90 and 20 seconds unless the tenant set others), counts down red in the last 5 seconds, keeps the session on I am still here, and on Exit or zero saves progress first, ends the session once, clears the device and opens Session ended.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ApiClient, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { IdleGuardView } from '@/features/auth/components/IdleGuard';
import { IdleTimer, applySession } from '@/features/auth/hooks/useIdleTimer';
import { SessionLoader } from '@/features/auth/hooks/useSession';
import { ExitSession } from '@/features/auth/hooks/useExitSession';
import { SessionApi, type SessionSummary } from '@/features/auth/services/session.service';
import type { Scheduler } from '@/features/auth/hooks/useCountdown';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import CustomerLayout from '@/app/(customer)/layout';
import { operation } from '../cus01/support/contract';
import { expectLikeHf, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const KIOSK: SessionSummary = { name: 'Amit', language: 'en', idleSeconds: 90, noticeSeconds: 20, deviceKind: 'kiosk' };
interface Call { url: string; init: { method?: string; headers?: Record<string, string>; body?: string } }
const reply = (status: number, body: unknown): FetchResponse => ({ status, ok: status < 300, headers: { get: () => null }, json: async () => body, text: async () => JSON.stringify(body) }) as unknown as FetchResponse;

/** One kiosk: the real loader, timer and exit over a fake clock, a fake server and a fake connection. */
function kiosk(summary: SessionSummary = KIOSK, opts: { online?: boolean; endFails?: boolean } = {}) {
  let time = 1_000_000;
  const timers = new Map<number, () => void>();
  let nextId = 1;
  const scheduler: Scheduler = { now: () => time, every: (fn) => { const id = nextId++; timers.set(id, fn); return id; }, cancel: (id) => void timers.delete(id) };
  const log: string[] = [];
  const calls: Call[] = [];
  let online = opts.online ?? true;
  let endFails = opts.endFails ?? false;
  let onChange: ((o: boolean) => void) | undefined;
  const fetch = (async (url: string, init: Call['init']) => {
    calls.push({ url, init });
    if (url.endsWith('/auth/session/end')) { if (endFails) throw new Error('offline'); return reply(204, null); }
    return reply(200, { data: { customerId: 'C-1', ...summary, expiresAt: '2026-12-28T18:00:00.000Z' } });
  }) as unknown as FetchLike;
  const api = new SessionApi(new ApiClient({ fetch }));
  const connection = { online: () => online, onChange: (fn: (o: boolean) => void) => { onChange = fn; return () => { onChange = undefined; }; } };
  const cleaner = { clear: async () => { log.push('clean'); return {}; } };
  const exit = new ExitSession({ queue: { flush: async () => { log.push('flush'); return {}; } }, api: { end: async () => { log.push('end'); await api.end(); } }, cleaner, go: (p) => { log.push(`go:${p}`); }, connection });
  const loader = new SessionLoader({ api, expired: { handle: () => { log.push('expired'); } }, stored: () => undefined });
  const timer = new IdleTimer({ scheduler, exit: () => exit.exit(), refetch: () => loader.refetch(), expired: { handle: () => { log.push('expired'); } }, cleaner, connection });
  return {
    log, calls, timer, loader, exit,
    async open() { await loader.load(); applySession(timer, loader.snapshot()); },
    advance(s: number) { for (let i = 0; i < s; i += 1) { time += 1000; [...timers.values()].forEach((fn) => fn()); } },
    setOnline(v: boolean) { online = v; }, setEndFails(v: boolean) { endFails = v; }, goOnline() { onChange?.(true); },
  };
}
const flush = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
const view = (k: ReturnType<typeof kiosk>, l: 'en' | 'hi' = 'en', child = 'LESSON-TIP') =>
  renderToStaticMarkup(<IdleGuardView idle={k.timer.snapshot()} onStay={() => undefined} onExit={() => undefined} store={new LanguageStore(mem(), l)}><main>{child}</main></IdleGuardView>);

describe('Notice after quiet time (TC-CUS02-008-J01 TC-CUS02-008-E01 TC-CUS02-008-J02 TC-CUS02-008-E02)', () => {
  it('after 90 seconds the notice shows over a dimmed copy and the screen under it is hidden from the reader', async () => {
    const k = kiosk();
    await k.open();
    k.advance(89);
    expect(view(k)).not.toContain('cb-over');
    k.advance(1);
    const out = view(k);
    expect(out).toContain('<div class="cb-over">');
    expect(out).toContain('cb-ghost');
    expect(out).toContain('aria-hidden="true"><main>LESSON-TIP</main>');
  });
  it('offers I am still here and Exit session and a counter that starts at 20 seconds', async () => {
    const k = kiosk();
    await k.open();
    k.advance(90);
    const out = view(k);
    expect(out).toContain('<span class="cdn">20</span>');
    expect(out).toContain('>I am still here</button>');
    expect(out).toContain('>Exit session</button>');
  });
  it('shows nothing extra while the customer is active', async () => {
    const k = kiosk();
    await k.open();
    const out = view(k);
    expect(out).not.toContain('cb-over');
    expect(out).toContain('<main>LESSON-TIP</main>');
    expect(out).not.toContain('aria-hidden');
  });
});

describe('I am still here (TC-CUS02-008-J03 TC-CUS02-008-E03)', () => {
  it('closes the notice, restarts the count and leaves the customer on the same screen; the server records the use', async () => {
    const k = kiosk();
    await k.open();
    k.advance(95);
    await k.timer.stillHere();
    const out = view(k);
    expect(out).not.toContain('cb-over');
    expect(out).toContain('<main>LESSON-TIP</main>');
    expect(k.calls.filter((c) => c.init.method === 'GET')).toHaveLength(2);
    k.advance(89);
    expect(k.timer.snapshot().phase).toBe('quiet');
  });
});

describe('Exit session and the counter at zero (TC-CUS02-008-J04 TC-CUS02-008-J05 TC-CUS02-008-J11 TC-CUS02-008-E04 TC-CUS02-008-E05 TC-CUS02-008-E11)', () => {
  it('Exit session saves first, ends the session once, and opens Session ended', async () => {
    const k = kiosk();
    await k.open();
    k.advance(95);
    await Promise.all([k.timer.exitNow(), k.timer.exitNow()]);
    expect(k.log).toEqual(['flush', 'end', `go:${ROUTES.ended}`]);
  });
  it('the counter at zero saves first, signs out and opens Session ended', async () => {
    const k = kiosk();
    await k.open();
    k.advance(110);
    await flush();
    expect(k.log).toEqual(['flush', 'end', `go:${ROUTES.ended}`]);
    expect(k.timer.snapshot().phase).toBe('ended');
  });
  it('progress is saved before the session ends however the customer leaves (menu, notice or counter)', async () => {
    const menu = kiosk();
    await menu.open();
    await menu.exit.exit();
    const notice = kiosk();
    await notice.open();
    notice.advance(95);
    await notice.timer.exitNow();
    const counter = kiosk();
    await counter.open();
    counter.advance(110);
    await flush();
    for (const k of [menu, notice, counter]) expect(k.log.indexOf('flush')).toBeLessThan(k.log.indexOf('end'));
  });
});

describe('Counter in the last 5 seconds (TC-CUS02-008-J06 TC-CUS02-008-E06)', () => {
  it('is red from 5 seconds left and not before', async () => {
    const k = kiosk();
    await k.open();
    k.advance(90 + 14);
    expect(view(k)).toContain('<div class="cb-count-n">');
    k.advance(1);
    expect(view(k)).toContain('<div class="cb-count-n red">');
  });
});

describe('Times of the session (TC-CUS02-008-J07 TC-CUS02-008-J08 TC-CUS02-008-E07 TC-CUS02-008-E08)', () => {
  it('the kiosk uses the values the tenant set (read from API-AUTH-06)', async () => {
    const k = kiosk({ ...KIOSK, idleSeconds: 30, noticeSeconds: 8 });
    await k.open();
    k.advance(29);
    expect(k.timer.snapshot().phase).toBe('quiet');
    k.advance(1);
    expect(k.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 8 });
  });
  it('a tenant that set none gets 90 and 20 seconds', async () => {
    const k = kiosk();
    await k.open();
    k.advance(90);
    expect(k.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 20 });
  });
  it('a phone has the same times unless the tenant gave phones others, and then those only', async () => {
    const same = kiosk({ ...KIOSK, deviceKind: 'phone' });
    await same.open();
    same.advance(90);
    expect(same.timer.snapshot().phase).toBe('notice');
    const other = kiosk({ ...KIOSK, deviceKind: 'phone', idleSeconds: 120, noticeSeconds: 30 });
    await other.open();
    other.advance(90);
    expect(other.timer.snapshot().phase).toBe('quiet');
    other.advance(30);
    expect(other.timer.snapshot()).toMatchObject({ phase: 'notice', remaining: 30 });
  });
});

describe('Hindi (TC-CUS02-008-J09 TC-CUS02-008-E09)', () => {
  it('the heading, the choices and the counter text show in Hindi', async () => {
    const k = kiosk({ ...KIOSK, language: 'hi' });
    await k.open();
    k.advance(95);
    const out = view(k, 'hi');
    for (const t of ['क्या आप वहाँ हैं?', 'मैं यहीं हूँ', 'सत्र समाप्त करें', ' सेकंड</small>']) expect(out, t).toContain(t);
  });
});

describe('Connection lost at zero (TC-CUS02-008-J10 TC-CUS02-008-E10)', () => {
  it('clears the details, opens Session ended, and retries the end call until it works', async () => {
    const k = kiosk(KIOSK, { online: false, endFails: true });
    await k.open();
    k.advance(110);
    await flush();
    expect(k.log.slice(0, 1)).toEqual(['clean']);
    expect(k.log).toContain(`go:${ROUTES.ended}`);
    const before = k.log.filter((l) => l === 'end').length;
    k.setEndFails(false);
    k.setOnline(true);
    k.goOnline();
    await flush();
    expect(k.log.filter((l) => l === 'end').length).toBe(before + 1);
    k.goOnline();
    await flush();
    expect(k.log.filter((l) => l === 'end').length).toBe(before + 1);
  });
});

describe('Server ended the session first (TC-CUS02-008-S01 path through the layout)', () => {
  it('shows nothing personal: the notice is not shown and the expired handler runs once', async () => {
    const k = kiosk();
    await k.open();
    k.timer.onServerEnd();
    k.timer.onServerEnd();
    expect(k.log.filter((l) => l === 'expired')).toHaveLength(1);
    expect(view(k)).not.toContain('cb-over');
  });
});

describe('Contracts (TC-CUS02-008-C05, TC-CUS02-008-C06)', () => {
  it('C06: the layout reads API-AUTH-06 with a GET and keeps no mobile number', async () => {
    expect(operation('/api/customer/v1/auth/session', 'get')).toBeDefined();
    const k = kiosk();
    await k.open();
    const get = k.calls.find((c) => c.init.method === 'GET')!;
    expect(get.url).toBe('/api/customer/v1/auth/session');
    expect(JSON.stringify(k.loader.snapshot())).not.toMatch(/\d{10}|mobile|phone/i);
  });
  it('C05: the end call is a POST with an Idempotency-Key and no body, sent once even when Exit and zero meet', async () => {
    expect(operation('/api/customer/v1/auth/session/end', 'post')).toBeDefined();
    const k = kiosk();
    await k.open();
    k.advance(109);
    const tap = k.timer.exitNow();
    k.advance(1);
    await tap;
    const ends = k.calls.filter((c) => c.url.endsWith('/auth/session/end'));
    expect(ends).toHaveLength(1);
    expect(ends[0]!.init.method).toBe('POST');
    expect(ends[0]!.init.headers?.['Idempotency-Key']).toMatch(/^.{16,64}$/);
    expect(ends[0]!.init.body).toBeUndefined();
  });
});

describe('UX-CUS-21 inside the layout', () => {
  it('the notice has the classes and texts of HF-CUS-21 (main and hindi-text)', async () => {
    const k = kiosk();
    await k.open();
    k.advance(90);
    expectLikeHf(view(k), 'HF-CUS-21-are-you-still-there.html', 'main', { classes: [/^cx-note$/, /^cx-ref$/, /^cx-title$/, /^cx-body$/], texts: [/^Hazard scenarios$/, /After 90 seconds without a touch/, /^K-D4$/] });
    const hk = kiosk({ ...KIOSK, language: 'hi' });
    await hk.open();
    hk.advance(90);
    const out = view(hk, 'hi');
    for (const m of hfView('HF-CUS-21-are-you-still-there.html', 'main').matchAll(/data-hi="([^"]+)"/g)) expect(out).toContain(m[1]!);
  });
});

describe('CustomerLayout (the file of the route group)', () => {
  const text = readFileSync(fileURLToPath(new URL('../../../src/app/(customer)/layout.tsx', import.meta.url)), 'utf8');
  it('is the default export and exports nothing else (a Next layout may not)', () => {
    expect(typeof CustomerLayout).toBe('function');
    expect(text.match(/^export /gm)).toHaveLength(1);
    expect(text).toMatch(/^export default /m);
  });
  it('draws its children (a signed-out first draw shows the page and no notice)', () => {
    const out = renderToStaticMarkup(<CustomerLayout><main>PAGE</main></CustomerLayout>);
    expect(out).toContain('<main>PAGE</main>');
    expect(out).not.toContain('cb-over');
  });
  it('holds no personal detail and no storage access', () => {
    expect(text).not.toMatch(/localStorage|sessionStorage|fetch\(|api-client/);
  });
});
