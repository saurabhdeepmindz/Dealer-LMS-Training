/**
 * @file    menu-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-02
 * @tc      TC-CUS02-007-J01..J09, E01..E09 (component tests; no browser), S03, C02, C05, UX-CUS-20
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the menu lists Language, My progress, My certificate and Exit session; the language switch saves to the profile; Exit session asks first and ends once; Hindi shows everywhere; the name is text and the mobile number is never shown.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiClient, ApiError, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { MenuController, MenuView, type MenuParts, type MenuSnapshot } from '@/features/auth/components/MenuPage';
import { ProgressApi, type ProgressView } from '@/features/programme/services/progress.service';
import { SessionApi } from '@/features/auth/services/session.service';
import { ExitSession } from '@/features/auth/hooks/useExitSession';
import { chooseLanguage } from '@/components/layout/LanguageSwitch';
import { LanguageStore } from '@/store/language.store';
import { ROUTES } from '@/constants/addressMap';
import { menuTextEn } from '@/resources/en/menu';
import { menuTextHi } from '@/resources/hi/menu';
import { operation } from '../cus01/support/contract';
import { expectLikeHf, hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const store = (l: 'en' | 'hi' = 'en') => new LanguageStore(mem(), l);
const PROGRESS: ProgressView = { percent: 11, stagesStarted: 1, stagesTotal: 3, lessonsDone: 1, lessonsTotal: 9, stages: [{ stageId: 's1', state: 'open', percent: 11 }], next: null, certificateEarned: false };
const NOW = { name: 'Amit Kumar', language: 'en' as const, deviceKind: 'kiosk' as const, idleSeconds: 90 };

function make(over: Partial<MenuParts> = {}, progress: ProgressView | Error = PROGRESS) {
  const calls = { exit: 0, saved: [] as string[], reads: 0 };
  const parts: MenuParts = {
    progress: { read: async () => { calls.reads += 1; if (progress instanceof Error) throw progress; return progress; } },
    profile: { saveLanguage: async (l) => { calls.saved.push(l); return l; } },
    session: { read: () => NOW },
    exit: async () => { calls.exit += 1; },
    ...over,
  };
  return { c: new MenuController(parts), calls };
}
const draw = (snap: MenuSnapshot, l: 'en' | 'hi' = 'en', extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(<MenuView snapshot={snap} store={store(l)} onLanguage={() => undefined} onExitTap={() => undefined} onStay={() => undefined} onConfirm={() => undefined} {...extra} />);
async function loaded(progress: ProgressView | Error = PROGRESS, over: Partial<MenuParts> = {}) {
  const m = make(over, progress);
  await m.c.load();
  return { ...m, snap: m.c.snapshot() };
}
const order = (out: string, ...texts: string[]) => texts.map((t) => out.indexOf(t));

describe('MenuPage rows (TC-CUS02-007-J01 TC-CUS02-007-E01)', () => {
  it('lists Language, My progress, My certificate and Exit session, in that order', async () => {
    const { snap } = await loaded({ ...PROGRESS, certificateEarned: true });
    const out = draw(snap);
    const at = order(out, 'Language', 'My progress', 'My certificate', 'Exit session');
    expect(at.every((n) => n > 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });
  it('has the title, the compact assistant line with the first name, and the Ask slot left for EPIC-CUS-04', async () => {
    const { snap } = await loaded();
    const out = draw(snap);
    expect(out).toContain('<h1 class="cx-title">Menu</h1>');
    expect(out).toContain('cx-asst compact');
    expect(out).toContain('Hi Amit. Change the language, see your progress or finish for now.');
    expect(out).toContain('class="cx-action ghost"');
    expect(out).not.toContain('cx-ask');
  });
  it('can put an Ask button in the slot', async () => {
    const { snap } = await loaded();
    expect(draw(snap, 'en', { askSlot: <a className="cx-ask" href="/ask">Ask</a> })).toContain('<a class="cx-ask" href="/ask">Ask</a>');
  });
});

describe('Language row (TC-CUS02-007-J02 TC-CUS02-007-E02)', () => {
  it('shows English and Hindi buttons inside cb-menu-lang with the current one on', async () => {
    const { snap } = await loaded();
    const out = draw(snap);
    expect(out).toContain('<div class="cb-menu-lang">');
    expect(out).toContain('<button type="button" class="on" data-l="en" aria-pressed="true">English</button>');
    expect(out).toContain('data-l="hi" aria-pressed="false">हिन्दी</button>');
  });
  it('switching changes the whole app at once and saves the choice to the profile', async () => {
    const { c, calls } = make();
    const s = store('en');
    chooseLanguage(s, 'hi', (l) => void c.saveLanguage(l));
    await Promise.resolve();
    expect(s.current()).toBe('hi');
    expect(calls.saved).toEqual(['hi']);
  });
  it('keeps the new language on the screen when the save fails', async () => {
    const { c } = make({ profile: { saveLanguage: async () => { throw new ApiError(500, 'INTERNAL', 'x'); } } });
    const s = store('en');
    chooseLanguage(s, 'hi', (l) => void c.saveLanguage(l));
    await Promise.resolve();
    expect(s.current()).toBe('hi');
  });
});

describe('My progress (TC-CUS02-007-J03 TC-CUS02-007-E03, N02, N03)', () => {
  it('opens the home screen and says how far the customer is', async () => {
    const { snap } = await loaded();
    const out = draw(snap);
    expect(out).toContain(`<a class="cx-row" href="${ROUTES.home}">`);
    expect(out).toContain('<b>My progress</b><small>Stage 1 of 3 started, 1 lesson done</small></span><span class="pct">11%</span>');
  });
  it('says lessons when there is more than one', async () => {
    const { snap } = await loaded({ ...PROGRESS, lessonsDone: 4 });
    expect(draw(snap)).toContain('4 lessons done');
  });
  it('a customer with no progress yet is told what to do, not shown an empty row', async () => {
    const { snap } = await loaded({ ...PROGRESS, percent: 0, stagesStarted: 0, lessonsDone: 0, stages: [] });
    const out = draw(snap);
    expect(out).toContain('Nothing started yet. Open the lessons to begin.');
    expect(out).not.toContain('class="pct"');
  });
  it('when the progress call fails the row says so and the other rows still work', async () => {
    const { snap } = await loaded(new ApiError(500, 'INTERNAL', 'x'));
    const out = draw(snap);
    expect(out).toContain('Could not load your progress. Open it to try again.');
    expect(out).toContain('My certificate');
    expect(out).toContain('Exit session');
  });
  it('shows Loading until the answer is in', () => {
    const { c } = make();
    expect(draw(c.snapshot())).toContain('<small>Loading</small>');
  });
  it('two devices of the same customer read the same progress (TC-CUS02-007-J09 TC-CUS02-007-E09)', async () => {
    const a = await loaded();
    const b = await loaded();
    expect(draw(a.snap)).toBe(draw(b.snap));
    expect(a.calls.reads).toBe(1);
    expect(b.calls.reads).toBe(1);
  });
});

describe('My certificate (TC-CUS02-007-J04 TC-CUS02-007-J08 TC-CUS02-007-E04 TC-CUS02-007-E08)', () => {
  it('not earned: the row says Not yet earned and opens the certificate screen that says what is left to do', async () => {
    const { snap } = await loaded();
    const out = draw(snap);
    expect(out).toContain(`<a class="cx-row" href="${ROUTES.certificate}">`);
    expect(out).toContain('<b>My certificate</b><small>Not yet earned</small>');
  });
  it('earned: the row says Safety Ready certificate and opens the certificate', async () => {
    const { snap } = await loaded({ ...PROGRESS, certificateEarned: true });
    const out = draw(snap);
    expect(out).toContain('<b>My certificate</b><small>Safety Ready certificate</small>');
    expect(out).toContain(`href="${ROUTES.certificate}"`);
  });
});

describe('Exit session (TC-CUS02-007-J05 TC-CUS02-007-J06 TC-CUS02-007-E05 TC-CUS02-007-E06)', () => {
  it('is a danger button; tapping it asks first and ends nothing', async () => {
    const { c, calls, snap } = await loaded();
    expect(draw(snap)).toContain('<button type="button" class="cx-row danger">');
    expect(draw(snap)).not.toContain('class="scrim');
    c.openExit();
    const out = draw(c.snapshot());
    expect(out).toContain('Exit session?</h2>');
    expect(out).toContain('Stay here');
    expect(calls.exit).toBe(0);
  });
  it('Stay here closes the question and the session is unchanged', async () => {
    const { c, calls } = await loaded();
    c.openExit();
    c.stay();
    expect(c.snapshot().confirming).toBe(false);
    expect(draw(c.snapshot())).not.toContain('class="scrim');
    expect(calls.exit).toBe(0);
  });
  it('confirming ends the session once, however many taps', async () => {
    const { c, calls } = await loaded();
    c.openExit();
    const a = c.confirmExit();
    const b = c.confirmExit();
    expect(c.snapshot().working).toBe(true);
    await Promise.all([a, b]);
    expect(calls.exit).toBe(1);
  });
  it('confirming does nothing when the question was not asked', async () => {
    const { c, calls } = await loaded();
    await c.confirmExit();
    expect(calls.exit).toBe(0);
  });
  it('a failed exit opens the question again so the customer can try once more', async () => {
    let n = 0;
    const { c } = await loaded(PROGRESS, { exit: async () => { n += 1; if (n === 1) throw new Error('x'); } });
    c.openExit();
    await c.confirmExit();
    expect(c.snapshot().working).toBe(false);
    expect(c.snapshot().confirming).toBe(true);
    await c.confirmExit();
    expect(n).toBe(2);
  });
});

describe('Hindi (TC-CUS02-007-J07 TC-CUS02-007-E07)', () => {
  it('shows every label, the confirmation text and the language switch in Hindi', async () => {
    const { c } = await loaded(PROGRESS, { session: { read: () => ({ ...NOW, name: 'अमित', language: 'hi' }) } });
    c.openExit();
    const out = draw(c.snapshot(), 'hi');
    for (const text of ['मेनू', 'नमस्ते अमित। भाषा बदलें, अपनी प्रगति देखें या अभी के लिए समाप्त करें।', 'भाषा', 'मेरी प्रगति', 'चरण 1 / 3 शुरू, 1 पाठ पूरा', 'मेरा प्रमाणपत्र', 'अभी तक नहीं मिला', 'सत्र समाप्त करें', 'अभी के लिए समाप्त करें', 'सत्र समाप्त करें?', 'यहीं रहें', 'हिन्दी']) expect(out, text).toContain(text);
  });
  it('has the same keys and holes in both tables', () => {
    expect(Object.keys(menuTextHi).sort()).toEqual(Object.keys(menuTextEn).sort());
    const holes = (s: string) => [...s.matchAll(/\{([A-Za-z]+)\}/g)].map((m) => m[1]).sort();
    for (const k of Object.keys(menuTextEn)) expect(holes(menuTextHi[k]!), k).toEqual(holes(menuTextEn[k]!));
    for (const [k, v] of Object.entries(menuTextHi)) if (!/^menu\.langEn$/.test(k)) expect(v, k).toMatch(/[\u0900-\u097F]|English/);
  });
});

describe('The name and the number (TC-CUS02-007-S03, AC-SEC-CUS-20-04)', () => {
  it('shows the name as text and never the mobile number, even if the session holds one', async () => {
    const withNumber = { ...NOW, name: '<img src=x onerror=alert(1)>', mobile: '9876543210', phone: '+919876543210' } as typeof NOW;
    const { snap } = await loaded(PROGRESS, { session: { read: () => withNumber } });
    const out = draw(snap);
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
    expect(out).not.toMatch(/9876543210|\+91/);
    expect(JSON.stringify(snap)).not.toMatch(/9876543210/);
  });
  it('works with no name (the line has no name)', async () => {
    const { snap } = await loaded(PROGRESS, { session: { read: () => undefined } });
    expect(draw(snap)).toContain('Change the language, see your progress or finish for now.');
  });
});

describe('Contracts through the shared client (TC-CUS02-007-C02, TC-CUS02-007-C05)', () => {
  interface Call { url: string; init: { method?: string; headers?: Record<string, string>; body?: string } }
  const reply = (status: number, body: unknown): FetchResponse => ({ status, ok: status < 300, headers: { get: () => null }, json: async () => body, text: async () => JSON.stringify(body) }) as unknown as FetchResponse;
  const fake = (answers: FetchResponse[]) => { const calls: Call[] = []; const fetch = (async (url: string, init: Call['init']) => { calls.push({ url, init }); return answers.shift() as FetchResponse; }) as unknown as FetchLike; return { calls, client: new ApiClient({ fetch }) }; };
  it('C02: the menu reads API-PRG-02 with a GET and no body', async () => {
    expect(operation('/api/customer/v1/programme/progress', 'get')).toBeDefined();
    const f = fake([reply(200, { data: PROGRESS })]);
    const { c } = make({ progress: new ProgressApi(f.client) });
    await c.load();
    expect(f.calls).toHaveLength(1);
    expect(f.calls[0]!.url).toBe('/api/customer/v1/programme/progress');
    expect(f.calls[0]!.init.method).toBe('GET');
    expect(c.snapshot().progress.status).toBe('ready');
  });
  it('C05: confirming sends POST API-AUTH-05 once with an Idempotency-Key and no body; 204', async () => {
    expect(operation('/api/customer/v1/auth/session/end', 'post')).toBeDefined();
    const f = fake([reply(204, null)]);
    const x = new ExitSession({ api: new SessionApi(f.client), cleaner: { clear: async () => ({}) }, go: () => undefined, connection: { online: () => true, onChange: () => () => undefined } });
    const { c } = make({ exit: () => x.exit() });
    c.openExit();
    await Promise.all([c.confirmExit(), c.confirmExit()]);
    expect(f.calls).toHaveLength(1);
    expect(f.calls[0]!.url).toBe('/api/customer/v1/auth/session/end');
    expect(f.calls[0]!.init.method).toBe('POST');
    expect(f.calls[0]!.init.headers?.['Idempotency-Key']).toMatch(/^.{16,64}$/);
    expect(f.calls[0]!.init.body).toBeUndefined();
  });
});

describe('UX-CUS-20: same classes and texts as HF-CUS-20-menu', () => {
  const ignore = { classes: [/^cx-ask$/, /^cx-note$/, /^cx-ref$/, /^cx-avatar$/, /^sm$/], texts: [/Mitra/, /AI assistant/, /Menu and Exit session are in the sample screens/, /^K-D3$/, /Ask$/] };
  it('main: Not yet earned', async () => {
    const { snap } = await loaded();
    expectLikeHf(draw(snap), 'HF-CUS-20-menu.html', 'main', ignore);
  });
  it('certificate-earned', async () => {
    const { snap } = await loaded({ ...PROGRESS, certificateEarned: true });
    expectLikeHf(draw(snap), 'HF-CUS-20-menu.html', 'certificate-earned', ignore);
  });
  it('hindi-labels: every data-hi text of the HF page is in the Hindi markup', async () => {
    const { c } = await loaded(PROGRESS, { session: { read: () => ({ ...NOW, name: 'अमित', language: 'hi' }) } });
    const out = draw(c.snapshot(), 'hi');
    const hi = [...hfView('HF-CUS-20-menu.html', 'main').matchAll(/data-hi="([^"]+)"/g)].map((m) => m[1]!).filter((t) => !/मित्र से पूछें/.test(t));
    expect(hi.length).toBeGreaterThan(5);
    for (const t of hi) expect(out, t).toContain(t);
  });
  it('the exit question has the HF text', async () => {
    const { c } = await loaded();
    c.openExit();
    const out = draw(c.snapshot());
    for (const t of ['Exit session?', 'Your progress is saved. You will need to enter your mobile number again to come back.', 'Stay here']) expect(out).toContain(t);
    expect(out).toContain('btn btn-primary');
  });
});
