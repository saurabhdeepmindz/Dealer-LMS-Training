/**
 * @file    home-ux-spec.spec.ts
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-IN-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: runs the UX walk of the home screen (tests/ux/home.ux.spec.ts) on the built screen against the HF pages, and proves the walk fails when the control it walks is taken away (a locked card turned into a link, a text missing, no keyboard access, English left in Hindi, the fold labels gone).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { HomePage } from '@/features/programme/components/HomePage';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { Programme, ProgressView } from '@/features/programme/types/programme.types';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { homeTextHi } from '@/resources/hi/programme-home';
import { HomeUxSpec, type HomeState, type HomeWorld } from '../../ux/home.ux.spec';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF5 = 'HF-CUS-05-home-the-three-stages.html';
const HF49 = 'HF-CUS-49-how-the-screens-grow-more-questions-and-.html';

const stage = (id: string, order: number, name: string, parts: string[], extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: parts.map((p, i) => ({ partId: `${id}${i + 1}`, name: p, order: i + 1 })), ...extra });
const THREE = [
  stage('a', 1, 'Awareness', ['Safety tips', 'Helmet tips', "My vehicle's safety"], { minutes: 5 }),
  stage('e', 2, 'Education', ['Family story', 'Hazard scenarios', 'Reaction and stopping distance']),
  stage('s', 3, 'Assessment', ['Quiz', 'Your result', 'Certificate']),
];
const NINE = Array.from({ length: 9 }, (_, i) => stage(`k${i}`, i + 1, `Stage ${i + 1}`, ['A', 'B']));
const prog = (stages: unknown[]): Programme => ({ version: 1, unlockInOrder: true, stages, modules: [] }) as Programme;
const view = (rows: Array<['done' | 'open' | 'locked', number]>, ids: string[], extra: Partial<ProgressView> = {}): ProgressView => ({
  percent: 0, stagesStarted: 0, stagesTotal: ids.length, lessonsDone: 0, lessonsTotal: 9,
  stages: rows.map(([state, percent], i) => ({ stageId: ids[i]!, state, percent })), next: null, certificateEarned: false, ...extra,
});
const IDS = ['a', 'e', 's'];
const CASES: Record<HomeState, { programme: Programme; progress: ProgressView; l: 'en' | 'hi' }> = {
  main: { programme: prog(THREE), l: 'en', progress: view([['open', 33.3], ['locked', 0], ['locked', 0]], IDS, { stagesStarted: 1, lessonsDone: 1, next: { stageId: 'a', lessonId: 'a1', tipIndex: 2 } }) },
  'first-visit': { programme: prog(THREE), l: 'en', progress: view([['open', 0], ['locked', 0], ['locked', 0]], IDS, { next: { stageId: 'a', lessonId: 'a1', tipIndex: 0 } }) },
  'all-stages-done': { programme: prog(THREE), l: 'en', progress: view([['done', 100], ['done', 100], ['done', 100]], IDS, { stagesStarted: 3, lessonsDone: 9, certificateEarned: true }) },
  'many-stages': { programme: prog(NINE), l: 'en', progress: view([['done', 100], ['done', 100], ['open', 0], ['locked', 0], ['locked', 0], ['locked', 0], ['locked', 0], ['locked', 0], ['locked', 0]], NINE.map((s) => s.stageId), { stagesStarted: 3, lessonsDone: 4, next: { stageId: 'k2', lessonId: 'k21', tipIndex: 0 } }) },
  'hindi-text': { programme: prog(THREE), l: 'hi', progress: view([['open', 33.3], ['locked', 0], ['locked', 0]], IDS, { stagesStarted: 1, lessonsDone: 1, next: { stageId: 'a', lessonId: 'a1', tipIndex: 2 } }) },
};

async function build(state: HomeState): Promise<string> {
  const c = CASES[state];
  const p = new ReadLoader<Programme>(async () => c.programme, () => undefined);
  const g = new ReadLoader<ProgressView>(async () => c.progress, () => undefined);
  await Promise.all([p.load(), g.load()]);
  const session = { read: () => ({ name: 'Amit Kumar', language: c.l, deviceKind: 'phone' as const, idleSeconds: 0 }) };
  const page = createElement(HomePage, { store: new LanguageStore(mem(), c.l), programmeLoader: p, progressLoader: g, session, guide: new GuideCardStore() });
  return renderToStaticMarkup(createElement(TenantProvider, { store: look }, page));
}

const reference = (state: HomeState): string => {
  if (state === 'many-stages') return readFileSync(new URL(`../../../../../docs/HF-Mockups/HighFidelity/05-Customer/${HF49}`, import.meta.url), 'utf8');
  return state === 'hindi-text' ? '' : hfView(HF5, state);
};

let markup: Record<HomeState, string>;
beforeAll(async () => {
  const states = Object.keys(CASES) as HomeState[];
  markup = Object.fromEntries(await Promise.all(states.map(async (s) => [s, await build(s)]))) as Record<HomeState, string>;
});

const world = (over: Partial<Record<HomeState, (html: string) => string>> = {}, hindi: readonly string[] = [homeTextHi['home.greeting']!.replace('{name}', 'Amit'), homeTextHi['home.next.continue']!.replace('{lesson}', 'Safety tips')]): HomeWorld => ({
  built: (s) => (over[s] ? over[s]!(markup[s]) : markup[s]),
  reference,
  hindi,
  english: ['Continue:', 'Hello,', 'Open now', 'Locked', 'Stages open in order'],
});

describe('HomeUxSpec on the built home screen', () => {
  it('walks the five UX states against the HF pages and finds no problem', () => {
    const r = new HomeUxSpec().run(world());
    expect(r.problems).toEqual([]);
    expect(r.ok).toBe(true);
  });
  it('compares the texts of the HF page in order, the classes and the number of cards for the three drawn states', () => {
    const spec = new HomeUxSpec();
    for (const s of ['main', 'first-visit', 'all-stages-done'] as const) expect(spec.compare(s, markup[s], reference(s))).toEqual([]);
  });
});

describe('HomeUxSpec fails when the control it walks is taken away', () => {
  it('fails when a locked card is a link', () => {
    const r = new HomeUxSpec().run(world({ main: (h) => h.replace('<div class="cx-stage locked"', '<a class="cx-stage locked" href="/learn/e/e1"') }));
    expect(r.ok).toBe(false);
    expect(r.problems.join(' ')).toContain('a locked card is a link');
  });
  it('fails when a text of the HF page is missing from the screen', () => {
    const r = new HomeUxSpec().run(world({ main: (h) => h.replace('Continue: Safety tips', 'Go') }));
    expect(r.problems.join(' ')).toContain('Continue: Safety tips');
  });
  it('fails when a locked card cannot be reached with the keyboard', () => {
    const r = new HomeUxSpec().run(world({ 'first-visit': (h) => h.replaceAll('tabindex="0"', '') }));
    expect(r.problems.join(' ')).toContain('cannot be reached with the keyboard');
  });
  it('fails when a class that the HF page does not have is used', () => {
    const r = new HomeUxSpec().run(world({ 'all-stages-done': (h) => h.replace('cx-stage done', 'cx-stage done fancy') }));
    expect(r.problems.join(' ')).toContain('fancy');
  });
  it('fails when a card is missing', () => {
    const r = new HomeUxSpec().run(world({ main: (h) => h.replace(/<div class="cx-stage locked"[\s\S]*?<\/svg><\/div>/, '') }));
    expect(r.ok).toBe(false);
  });
  it('fails when a fixed width is wider than a narrow phone', () => {
    const r = new HomeUxSpec().run(world({ main: (h) => h.replace('<h1 class="cx-title"', '<h1 style="width:480px" class="cx-title"') }));
    expect(r.problems.join(' ')).toContain('wider than a narrow phone');
  });
  it('fails when the folded list loses its labels', () => {
    const r = new HomeUxSpec().run(world({ 'many-stages': (h) => h.replace('Completed stages (', 'Done (') }));
    expect(r.problems.join(' ')).toContain('Completed stages (');
  });
  it('fails when English is left in the Hindi state, or a Hindi text is missing', () => {
    const left = new HomeUxSpec().run(world({ 'hindi-text': (h) => `${h}Continue: x` }));
    expect(left.problems.join(' ')).toContain('English text "Continue:"');
    const missing = new HomeUxSpec().run(world({}, ['no such Hindi text']));
    expect(missing.problems.join(' ')).toContain('Hindi text "no such Hindi text" is missing');
  });
});
