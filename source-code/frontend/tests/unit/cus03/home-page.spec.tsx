/**
 * @file    home-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-02
 * @tc      TC-CUS03-008-C01, E01..E16, J01..J16, S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the home screen. It reads the stage list (API-PRG-01) and the progress (API-PRG-02), shows a greeting with the first name as plain text, one card per stage (or the fold when there are more than four), the guide card line, the note on the order and the primary button of the next step. The E cases are component tests of the markup of the HF pages; the J cases are the same journeys at the level of the data the screen works out; no stage name is written in the code.
 */
import { programmeQuery } from '@/features/programme/hooks/useProgramme';
import { progressQuery } from '@/features/programme/hooks/useProgress';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup, ReadLoader } from '../support/query';
import { HomePage, noticeFor } from '@/features/programme/components/HomePage';
import { buildHomeModel } from '@/features/programme/utils/home-model';
import { ProgrammeClient, PROGRAMME_PATH } from '@/features/programme/services/programme.service';
import { foldLayout } from '@/features/programme/components/StageList';
import type { Programme, ProgressView } from '@/features/programme/types/programme.types';
import { ApiClient, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { makeText } from '@/lib/use-text';
import { ROUTES, learnLessonPath } from '@/constants/addressMap';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { homeTextHi } from '@/resources/hi/programme-home';
import { classNames, hfView } from '../cus01/support/hf';
import { operation } from '../cus01/support/contract';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF = 'HF-CUS-05-home-the-three-stages.html';

const stage = (id: string, order: number, name: string, parts: string[], extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: parts.map((p, i) => ({ partId: `${id}${i + 1}`, name: p, order: i + 1 })), ...extra });
const THREE = [
  stage('a', 1, 'Awareness', ['Safety tips', 'Helmet tips', "My vehicle's safety"], { minutes: 5 }),
  stage('e', 2, 'Education', ['Family story', 'Hazard scenarios', 'Reaction and stopping distance']),
  stage('s', 3, 'Assessment', ['Quiz', 'Your result', 'Certificate']),
];
const prog = (stages: unknown[], unlockInOrder = true): Programme => ({ version: 1, unlockInOrder, stages, modules: [] }) as Programme;
const view = (states: Array<['done' | 'open' | 'locked', number]>, ids: string[], extra: Partial<ProgressView> = {}): ProgressView => ({
  percent: 0, stagesStarted: 0, stagesTotal: ids.length, lessonsDone: 0, lessonsTotal: 9,
  stages: states.map(([state, percent], i) => ({ stageId: ids[i]!, state, percent })), next: null, certificateEarned: false, ...extra,
});
const IDS3 = ['a', 'e', 's'];
const FIRST = view([['open', 0], ['locked', 0], ['locked', 0]], IDS3, { next: { stageId: 'a', lessonId: 'a1', tipIndex: 0 } });
const MID = view([['open', 33.3], ['locked', 0], ['locked', 0]], IDS3, { stagesStarted: 1, lessonsDone: 1, percent: 11, next: { stageId: 'a', lessonId: 'a1', tipIndex: 2 } });
const ALL = view([['done', 100], ['done', 100], ['done', 100]], IDS3, { stagesStarted: 3, lessonsDone: 9, percent: 100, certificateEarned: true });

const loaded = async <T,>(data: T): Promise<ReadLoader<T>> => { const l = new ReadLoader<T>(async () => data, () => undefined); await l.load(); return l; };
interface Opts { programme?: Programme; progress?: ProgressView; name?: string | null; l?: 'en' | 'hi'; notice?: string; guide?: GuideCardStore }
async function draw(o: Opts = {}): Promise<string> {
  const programme = await loaded(o.programme ?? prog(THREE));
  const progress = await loaded(o.progress ?? FIRST);
  const session = { read: () => (o.name === null ? undefined : { name: o.name ?? 'Amit Kumar', language: 'en' as const, deviceKind: 'phone' as const, idleSeconds: 0 }) };
  return renderToStaticMarkup(
    <TenantProvider store={look}>
      <HomePage store={lang(o.l ?? 'en')} programmeRead={programme} progressRead={progress} session={session} guide={o.guide ?? new GuideCardStore()} initialNotice={o.notice} />
    </TenantProvider>,
  );
}
const T = (l: 'en' | 'hi' = 'en') => makeText({ current: () => l });
const model = (o: { programme?: Programme; progress?: ProgressView; name?: string | null; l?: 'en' | 'hi' } = {}) =>
  buildHomeModel({ programme: o.programme ?? prog(THREE), progress: o.progress ?? FIRST, name: o.name === undefined ? 'Amit Kumar' : o.name, language: o.l ?? 'en', t: T(o.l ?? 'en') });
const count = (s: string, n: string) => s.split(n).length - 1;
const classesOk = (out: string, views: string[], extra: string[] = []) => {
  const hf = new Set([...views.flatMap((v) => classNames(hfView(HF, v))), ...extra]);
  for (const c of classNames(out)) expect([c, hf.has(c)]).toEqual([c, true]);
};

describe('TC-CUS03-008-C01 the screen reads API-PRG-01', () => {
  it('TC-CUS03-008-C01 the stage list is read with the address and method of the contract and drawn from the answer', async () => {
    const calls: string[] = [];
    const answer: FetchResponse = { status: 200, json: async () => ({ data: prog(THREE) }), headers: { get: () => '"v1"' } };
    const fetch: FetchLike = async (url, init) => { calls.push(`${init.method} ${url}`); return answer; };
    const op = operation('/api/customer/v1/programme', 'get');
    expect(op?.['x-contract-id']).toBe('API-PRG-01');
    const l = new ReadLoader(() => new ProgrammeClient(new ApiClient({ fetch })).getProgramme(), () => undefined);
    await l.load();
    const out = renderToStaticMarkup(<TenantProvider store={look}><HomePage store={lang('en')} programmeRead={l} progressRead={await loaded(FIRST)} session={{ read: () => undefined }} guide={new GuideCardStore()} /></TenantProvider>);
    expect(calls).toEqual([`GET ${PROGRAMME_PATH}`]);
    expect(out).toContain('Awareness');
  });
});

describe('the screen while it loads, fails or has nothing', () => {
  it('shows a loading line while the lists are read', () => {
    const p = new ReadLoader<Programme>(async () => prog(THREE));
    const g = new ReadLoader<ProgressView>(async () => FIRST);
    const out = renderToStaticMarkup(<TenantProvider store={look}><HomePage store={lang('en')} programmeRead={p} progressRead={g} session={{ read: () => undefined }} guide={new GuideCardStore()} /></TenantProvider>);
    expect(out).toContain('Loading your stages');
    expect(out).not.toContain('cx-stage');
  });
  it('shows a plain error with a try again button and no technical text when a read failed', async () => {
    const p = new ReadLoader<Programme>(async () => { throw new Error('boom 500 stack'); }, () => undefined);
    await p.load();
    const g = await loaded(FIRST);
    const out = renderToStaticMarkup(<TenantProvider store={look}><HomePage store={lang('en')} programmeRead={p} progressRead={g} session={{ read: () => undefined }} guide={new GuideCardStore()} /></TenantProvider>);
    expect(out).toContain('We could not load your stages');
    expect(out).toContain('Try again');
    expect(out).not.toContain('boom');
  });
  it('shows a short line when the tenant has no stage to show', async () => {
    expect(await draw({ programme: prog([]), progress: view([], []) })).toContain('There are no stages to show yet.');
  });
});

describe('the greeting and the cards (AC 01 to 05)', () => {
  it('TC-CUS03-008-E01 the heading reads Hello and the first name of the session, in the markup of the HF page', async () => {
    const out = await draw({ progress: MID });
    expect(out).toContain('<h1 class="cx-title">Hello, Amit</h1>');
    expect(out).not.toContain('Guest');
    expect(hfView(HF, 'main')).toContain('<h1 class="cx-title">Hello, Amit</h1>');
  });
  it('TC-CUS03-008-J01 with no name the heading is Hello alone and never Guest', async () => {
    expect(model({ name: null }).greeting).toBe('Hello');
    expect(model({ name: '+91 98765 43210' }).greeting).toBe('Hello');
    expect(model({ name: 'Amit Kumar' }).greeting).toBe('Hello, Amit');
    expect(await draw({ name: null })).not.toContain('Guest');
  });
  it('TC-CUS03-008-E02 there is one card per stage with the name, the parts and the state as a ring, a tick or a lock', async () => {
    const out = await draw({ progress: MID });
    expect(count(out, 'class="cx-stage ')).toBe(3);
    for (const n of ['Awareness', 'Education', 'Assessment', 'Safety tips · Helmet tips · My vehicle&#x27;s safety']) expect(out).toContain(n);
    expect(out).toContain('stroke-dashoffset="83.8"');
    classesOk(out, ['main'], ['sr-only']);
  });
  it('TC-CUS03-008-J02 the model has one item per stage with the name, the parts, the state and the percent of the progress', () => {
    const m = model({ progress: MID });
    expect(m.items.map((i) => [i.number, i.name, i.state, i.percent])).toEqual([[1, 'Awareness', 'open', 33.3], [2, 'Education', 'locked', 0], [3, 'Assessment', 'locked', 0]]);
    expect(m.items[0]!.parts).toEqual(['Safety tips', 'Helmet tips', "My vehicle's safety"]);
    expect(m.items[0]!.minutes).toBe(5);
  });
  it('TC-CUS03-008-E03 the open stage is a link card and the other two show a lock and no link', async () => {
    const out = await draw({ progress: MID });
    expect(out).toContain('<a class="cx-stage open" href="/learn/a/a1">');
    expect(count(out, 'cx-stage locked')).toBe(2);
    expect(out).toContain('data-locked="Awareness"');
    expect(out).toContain('data-locked="Education"');
  });
  it('TC-CUS03-008-J03 an open stage links to its next lesson; a locked stage has no address and names the stage before it', () => {
    const [a, e, s] = model({ progress: MID }).items;
    expect(a!.href).toBe(learnLessonPath('a', 'a1'));
    expect([e!.href, s!.href]).toEqual([undefined, undefined]);
    expect([e!.blockedBy, s!.blockedBy]).toEqual(['Awareness', 'Education']);
  });
  it('TC-CUS03-008-E04 tapping a locked card shows a short notice on the same screen and opens nothing', async () => {
    const out = await draw({ progress: MID, notice: 'Awareness' });
    expect(out).toContain('Finish Awareness first.');
    expect(out).toContain('class="cx-alert info"');
    expect(out).not.toContain('/learn/e');
    expect(await draw({ progress: MID })).not.toContain('Finish Awareness first.');
  });
  it('TC-CUS03-008-J04 the tap on a locked card gives the notice with the name of the stage to finish, and a card that is not locked gives none', () => {
    const [a, e] = model({ progress: MID }).items;
    expect(noticeFor(e!)).toBe('Awareness');
    expect(noticeFor(a!)).toBeNull();
  });
  it('TC-CUS03-008-E05 when the tenant turned unlock order off no card is locked and every card is a link', async () => {
    const out = await draw({ programme: prog(THREE, false), progress: view([['open', 0], ['locked', 0], ['locked', 0]], IDS3, { next: { stageId: 'a', lessonId: 'a1', tipIndex: 0 } }) });
    expect(out).not.toContain('cx-stage locked');
    expect(count(out, '<a class="cx-stage open"')).toBe(3);
  });
  it('TC-CUS03-008-J05 with unlock order off every stage is open with the address of its first lesson', () => {
    const items = model({ programme: prog(THREE, false), progress: view([['open', 0], ['locked', 0], ['locked', 0]], IDS3) }).items;
    expect(items.map((i) => i.state)).toEqual(['open', 'open', 'open']);
    expect(items.map((i) => i.href)).toEqual([learnLessonPath('a', 'a1'), learnLessonPath('e', 'e1'), learnLessonPath('s', 's1')]);
  });
});

describe('the primary button, skipped tips, the fold, tenant names and Hindi (AC 06 to 11)', () => {
  it('TC-CUS03-008-E06 the primary button names the next step and opens the next lesson', async () => {
    const out = await draw({ progress: MID });
    expect(out).toContain('<a class="cx-btn" href="/learn/a/a1">Continue: Safety tips</a>');
    expect(out).toContain('class="cx-action"');
  });
  it('TC-CUS03-008-J06 the lesson of the primary button is the one the server gave in next, found in the parts of its stage', () => {
    const next = model({ progress: view([['open', 50], ['locked', 0], ['locked', 0]], IDS3, { stagesStarted: 1, lessonsDone: 1, next: { stageId: 'a', lessonId: 'a2', tipIndex: 0 } }) }).next;
    expect(next).toEqual({ kind: 'lesson', mode: 'continue', href: learnLessonPath('a', 'a2'), lessonName: 'Helmet tips' });
  });
  it('TC-CUS03-008-E07 a stage with skipped tips is drawn as open, not as done', async () => {
    const out = await draw({ progress: view([['open', 100], ['locked', 0], ['locked', 0]], IDS3, { stagesStarted: 1, lessonsDone: 2, next: { stageId: 'a', lessonId: 'a3', tipIndex: 0 } }) });
    expect(out).toContain('cx-stage open');
    expect(out).not.toContain('cx-stage done');
  });
  it('TC-CUS03-008-J07 the screen never promotes a stage to done: the state is the one of the server even at 100 percent', () => {
    expect(model({ progress: view([['open', 100], ['locked', 0], ['locked', 0]], IDS3, { next: { stageId: 'a', lessonId: 'a3', tipIndex: 0 } }) }).items[0]!.state).toBe('open');
  });
  it('TC-CUS03-008-E08 four stages are four cards and there is no fold', async () => {
    const four = [...THREE, stage('x', 4, 'Extra', ['One'])];
    const out = await draw({ programme: prog(four), progress: view([['open', 0], ['locked', 0], ['locked', 0], ['locked', 0]], [...IDS3, 'x']) });
    expect(count(out, 'class="cx-stage ')).toBe(4);
    expect(out).not.toContain('sdone');
  });
  it('TC-CUS03-008-J08 up to four stages are listed in full', () => {
    expect(model().items).toHaveLength(3);
  });
  it('TC-CUS03-008-E09 more than four stages show the folded line, the next stage in full and the later stages as short rows', async () => {
    const six = Array.from({ length: 6 }, (_, i) => stage(`k${i}`, i + 1, `Stage ${i + 1}`, ['A', 'B']));
    const ids = six.map((s) => s.stageId);
    const out = await draw({ programme: prog(six), progress: view([['done', 100], ['done', 100], ['open', 0], ['locked', 0], ['locked', 0], ['locked', 0]], ids, { next: { stageId: 'k2', lessonId: 'k21', tipIndex: 0 }, stagesStarted: 3, lessonsDone: 4 }) });
    expect(out).toContain('Completed stages (2 of 6)');
    expect(out).toContain('Your next stage');
    expect(out).toContain('Coming up (3)');
    expect(count(out, 'cx-stage-row')).toBe(3);
  });
  it('TC-CUS03-008-J09 the fold layout of the items has the finished ones apart, the next one and the later ones with a show-all control past three', () => {
    const nine = Array.from({ length: 9 }, (_, i) => stage(`k${i}`, i + 1, `Stage ${i + 1}`, ['A']));
    const states = nine.map((_, i): ['done' | 'open' | 'locked', number] => [i < 2 ? 'done' : i === 2 ? 'open' : 'locked', i < 2 ? 100 : 0]);
    const m = model({ programme: prog(nine), progress: view(states, nine.map((s) => s.stageId)) });
    const f = foldLayout(m.items, false, false);
    expect([f.done.length, f.next?.stageId, f.coming.length, f.shown.length, f.more]).toEqual([2, 'k2', 6, 3, true]);
  });
  it('TC-CUS03-008-E10 the cards follow the names and the order of the tenant', async () => {
    const own = [stage('n', 2, 'Night riding', ['Lights']), stage('r', 1, 'Rain riding', ['Grip'])];
    const out = await draw({ programme: prog(own), progress: view([['open', 0], ['locked', 0]], ['r', 'n'], { next: { stageId: 'r', lessonId: 'r1', tipIndex: 0 } }) });
    expect(out.indexOf('Rain riding')).toBeLessThan(out.indexOf('Night riding'));
    expect(out).not.toContain('Awareness');
  });
  it('TC-CUS03-008-J10 the model sorts by the order of the tenant, leaves out hidden stages and no stage name is written in the code', () => {
    const own = [stage('n', 2, 'Night riding', ['Lights']), stage('h', 3, 'Hidden one', ['X'], { hidden: true }), stage('r', 1, 'Rain riding', ['Grip'])];
    const m = model({ programme: prog(own), progress: view([['open', 0], ['locked', 0], ['locked', 0]], ['r', 'n', 'h']) });
    expect(m.items.map((i) => i.name)).toEqual(['Rain riding', 'Night riding']);
    for (const f of ['src/features/programme/utils/home-model.ts', 'src/features/programme/components/HomePage/HomePage.tsx']) {
      const code = readFileSync(new URL(`../../../${f}`, import.meta.url), 'utf8');
      for (const n of ['Awareness', 'Education', 'Assessment']) expect([f, code.includes(n)]).toEqual([f, false]);
    }
  });
  it('TC-CUS03-008-E11 in Hindi the greeting, the guide line and the button are in Hindi and the cards keep the names of the tenant', async () => {
    const out = await draw({ progress: MID, l: 'hi' });
    expect(out).toContain('नमस्ते, Amit');
    expect(out).toContain(homeTextHi['home.next.continue']!.replace('{lesson}', 'Safety tips'));
    expect(out).toContain('Awareness');
    expect(out).toContain('stroke-dashoffset="83.8"');
  });
  it('TC-CUS03-008-J11 switching the language changes the text only and reads the lists again; the progress of the model is the same', async () => {
    const en = model({ progress: MID });
    const hi = model({ progress: MID, l: 'hi' });
    expect(hi.items.map((i) => [i.state, i.percent, i.href])).toEqual(en.items.map((i) => [i.state, i.percent, i.href]));
    expect(hi.greeting).not.toBe(en.greeting);
    // the language is part of the query key, so another language is another read of both lists
    expect(programmeQuery(undefined, undefined, 'hi').queryKey).not.toEqual(programmeQuery(undefined, undefined, 'en').queryKey);
    expect(progressQuery(undefined, undefined, 'hi').queryKey).not.toEqual(progressQuery(undefined, undefined, 'en').queryKey);
    expect(programmeQuery(undefined, undefined, 'en').queryKey).toEqual(programmeQuery(undefined, undefined, 'en').queryKey);
  });
});

describe('the first visit, the finished programme and the review (AC 12 to 16)', () => {
  it('TC-CUS03-008-E12 on the first visit the guide welcomes the customer by name, the button says Start and the profile notice shows', async () => {
    const out = await draw();
    expect(out).toContain('Welcome, Amit! There are three short stages. Let&#x27;s start with Awareness. It takes about 5 minutes.');
    expect(out).toContain('>Start: Safety tips</a>');
    expect(out).toContain('Your profile is ready.');
    classesOk(out, ['first-visit'], ['sr-only']);
  });
  it('TC-CUS03-008-J12 the first visit is a customer with no lesson done and no stage started; Awareness is the only open stage', () => {
    const m = model();
    expect(m.mode).toBe('first-visit');
    expect(m.items.filter((i) => i.state === 'open').map((i) => i.name)).toEqual(['Awareness']);
    expect(m.next).toMatchObject({ kind: 'lesson', mode: 'start', lessonName: 'Safety tips' });
    expect(model({ progress: MID }).mode).toBe('continue');
  });
  it('TC-CUS03-008-E13 on the first visit the card and the button open the same first tip', async () => {
    const out = await draw();
    expect(out).toContain('<a class="cx-stage open" href="/learn/a/a1">');
    expect(out).toContain('<a class="cx-btn" href="/learn/a/a1">');
  });
  it('TC-CUS03-008-J13 the card address and the button address of the first visit are the same lesson address', () => {
    const m = model();
    expect(m.items[0]!.href).toBe(learnLessonPath('a', 'a1'));
    expect(m.next).toMatchObject({ href: learnLessonPath('a', 'a1') });
  });
  it('TC-CUS03-008-E14 when every stage is done all cards show a tick and the guide says the certificate is ready', async () => {
    const out = await draw({ progress: ALL });
    expect(count(out, 'cx-stage done')).toBe(3);
    expect(out).toContain('Well done, Amit! You finished all three stages and passed the quiz. Your certificate is ready.');
    classesOk(out, ['all-stages-done'], ['sr-only']);
  });
  it('TC-CUS03-008-J14 all stages done is the all-done mode; without a certificate the guide does not say it is ready', () => {
    const m = model({ progress: ALL });
    expect(m.mode).toBe('all-done');
    expect(m.guide).toContain('certificate is ready');
    expect(model({ progress: { ...ALL, certificateEarned: false } }).guide).not.toContain('certificate');
  });
  it('TC-CUS03-008-E15 when all stages are done the primary button opens the certificate and a second button takes the quiz again', async () => {
    const out = await draw({ progress: ALL });
    expect(out).toContain(`<a class="cx-btn" href="${ROUTES.certificate}">See my certificate</a>`);
    expect(out).toContain(`<a class="cx-btn sec" href="${ROUTES.assessment}">Take the quiz again</a>`);
  });
  it('TC-CUS03-008-J15 the next step of a finished programme is the certificate and the quiz; with no certificate it is the assessment alone', () => {
    expect(model({ progress: ALL }).next).toEqual({ kind: 'finished', certificateHref: ROUTES.certificate, quizHref: ROUTES.assessment });
    expect(model({ progress: { ...ALL, certificateEarned: false } }).next).toEqual({ kind: 'stage', href: ROUTES.assessment, stageName: 'Assessment' });
  });
  it('TC-CUS03-008-E16 a finished stage opens for review from its card', async () => {
    const out = await draw({ progress: ALL });
    expect(out).toContain('<a class="cx-stage done" href="/learn/a/a1">');
  });
  it('TC-CUS03-008-J16 the card of a finished stage links to its first lesson and keeps its full progress', () => {
    const [a] = model({ progress: ALL }).items;
    expect([a!.state, a!.percent, a!.href]).toEqual(['done', 100, learnLessonPath('a', 'a1')]);
  });
});

describe('TC-CUS03-008-S02 the greeting name is shown as plain text', () => {
  it('TC-CUS03-008-S02 markup or script in the name is shown as characters and nothing runs', async () => {
    for (const name of ['<script>alert(1)</script>', '<img src=x onerror=alert(1)> Kumar', '"><svg onload=alert(1)>']) {
      const out = await draw({ name });
      expect(out).not.toMatch(/<script|<img|<svg onload/i);
      expect(out).not.toMatch(/\son[a-z]+=/i);
    }
  });
  it('TC-CUS03-008-S02 a name with direction or control characters is cleaned and a mobile number is not shown as the name', async () => {
    const out = await draw({ name: '\u202eAmit\u0007 Kumar' });
    expect(out).not.toMatch(/[\u202e\u0007]/);
    expect(await draw({ name: '9876543210' })).not.toContain('9876543210');
  });
});

describe('the guide card line and the Ask slot on the screen', () => {
  it('draws the assistant card with the guide text and leaves the place of the Ask button for the chat epic', async () => {
    const out = await draw({ progress: MID });
    expect(out).toContain('Great to see you again, Amit! Let&#x27;s carry on with Awareness. It takes about 5 minutes.');
    expect(out).toContain('cx-asst');
  });
  it('the locked notice and the stage list never carry the lesson address of a locked stage', async () => {
    const out = await draw({ progress: MID, notice: 'Awareness' });
    expect(out).not.toMatch(/\/learn\/(e|s)\//);
  });
});
