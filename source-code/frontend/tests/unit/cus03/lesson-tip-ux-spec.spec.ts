/**
 * @file    lesson-tip-ux-spec.spec.ts
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-IN-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: runs the UX walk of the Awareness tip screen (tests/ux/lesson-tip.ux.spec.ts) on the built screen against the HF page, and proves the walk fails when the control it walks is taken away (the labels of the bar, the back arrow, a button, the Hindi text, a class the page does not have).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LessonTipPage } from '@/features/programme/components/LessonTipPage';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { LessonRead } from '@/features/programme/hooks/useLesson';
import type { LessonTip, LessonView } from '@/features/programme/services/lesson.service';
import { initFlow, step, type FlowState } from '@/features/programme/utils/tip-flow';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { lessonTextHi } from '@/resources/hi/programme-lesson';
import { LessonTipUxSpec, type LessonTipState, type LessonTipWorld } from '../../ux/lesson-tip.ux.spec';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF = 'HF-CUS-06-lesson-tip-awareness.html';

const EN0 = { heading: 'Walk round it before you ride', text: 'Tyres firm and not worn, both brakes firm, lights, indicators and horn working, mirrors set, side-stand up. It takes less than a minute.', alt: 'Rider crouching to check the front tyre' };
const HI0 = { heading: 'सवारी से पहले बाइक का एक चक्कर लगाएँ', text: 'टायर कसे हुए और घिसे नहीं हों, दोनों ब्रेक कसे हों, लाइट, इंडिकेटर और हॉर्न चल रहे हों, शीशे ठीक हों, साइड-स्टैंड ऊपर हो। इसमें एक मिनट से भी कम लगता है।', alt: 'सामने के टायर की जाँच करता सवार' };
const tip = (i: number, c: typeof EN0, lang: string): LessonTip => ({
  index: i, kind: 'text', heading: i === 0 ? c.heading : `Heading ${i + 1}`, text: i === 0 ? c.text : `Text ${i + 1}`, usedLanguage: lang, pictureAddress: `https://files.example.test/p${i}.jpg`,
  pictureAlt: i === 0 ? c.alt : `Alt ${i + 1}`, aiGenerated: true, clipAddress: null, readAloud: true, state: 'not_started',
});
const lesson = (l: 'en' | 'hi'): LessonView => ({
  lessonId: 'a1', stageId: 'a', name: l === 'hi' ? 'जागरूकता' : 'Awareness', tipCount: 5, language: l, complete: false, rewardLink: null,
  tips: [0, 1, 2, 3, 4].map((i) => tip(i, l === 'hi' ? HI0 : EN0, l)), vehicle: null,
});
const stageName = (l: 'en' | 'hi') => (l === 'hi' ? 'सुरक्षा सुझाव' : 'Safety tips');
void stageName;

const skippedFlow = (): FlowState => {
  let f = initFlow(lesson('en').tips);
  for (const m of ['seen', 'skipped', 'seen', 'skipped', 'seen'] as const) f = step(f, m);
  return f;
};
const CASES: Record<LessonTipState, { l: 'en' | 'hi'; flow?: FlowState; picture?: 'loading' | 'slow' | 'loaded' | 'failed' }> = {
  main: { l: 'en', picture: 'loading' },
  'hindi-text': { l: 'hi', picture: 'loading' },
  'picture-slow-to-load': { l: 'en', picture: 'slow' },
  'skipped-tips-offered-again': { l: 'en', flow: skippedFlow(), picture: 'loading' },
  'later-tip': { l: 'en', flow: step(step(initFlow(lesson('en').tips), 'seen'), 'skipped'), picture: 'loading' },
};

async function build(state: LessonTipState): Promise<string> {
  const c = CASES[state];
  const loader = new ReadLoader<LessonRead>(async () => ({ kind: 'lesson', lesson: lesson(c.l) }), () => undefined);
  await loader.load();
  const page = createElement(LessonTipPage, { stageId: 'a', lessonId: 'a1', store: new LanguageStore(mem(), c.l), lessonLoader: loader, guide: new GuideCardStore(), initialFlow: c.flow, pictureStatus: c.picture });
  return renderToStaticMarkup(createElement(TenantProvider, { store: look }, page));
}

let markup: Record<LessonTipState, string>;
beforeAll(async () => {
  const states = Object.keys(CASES) as LessonTipState[];
  markup = Object.fromEntries(await Promise.all(states.map(async (s) => [s, await build(s)]))) as Record<LessonTipState, string>;
});

const world = (over: Partial<Record<LessonTipState, (html: string) => string>> = {}, hindi: readonly string[] = [lessonTextHi['lesson.continue']!, lessonTextHi['lesson.skip']!, 'सुझाव 1 / 5']): LessonTipWorld => ({
  built: (s) => (over[s] ? over[s]!(markup[s]) : markup[s]),
  reference: (s) => (s === 'later-tip' ? '' : s === 'hindi-text' ? hfView(HF, s) : hfView(HF, s)),
  hindi,
  english: ['Continue', 'Skip', 'Tip 1 of'],
});

describe('LessonTipUxSpec on the built Awareness tip screen', () => {
  it('walks the four UX states against the HF page and finds no problem', () => {
    const r = new LessonTipUxSpec().run(world());
    expect(r.problems).toEqual([]);
    expect(r.ok).toBe(true);
  });
  it('compares the texts of the HF page in order and the classes for each drawn state', () => {
    const spec = new LessonTipUxSpec();
    for (const s of ['main', 'picture-slow-to-load', 'skipped-tips-offered-again'] as const) expect(spec.compare(s, markup[s], hfView(HF, s))).toEqual([]);
  });
});

describe('LessonTipUxSpec fails when the control it walks is taken away', () => {
  it('fails when the segments of the bar lose their text labels', () => {
    const r = new LessonTipUxSpec().run(world({ main: (h) => h.replaceAll('<span class="sr-only">This tip</span>', '') }));
    expect(r.problems.join(' ')).toContain('label');
  });
  it('fails when the bar is not a progress bar with a value', () => {
    const r = new LessonTipUxSpec().run(world({ main: (h) => h.replace('role="progressbar"', '').replace(/aria-valuenow="\d"/, '') }));
    expect(r.problems.join(' ')).toContain('progress bar');
  });
  it('fails when a later tip has no back arrow with a name', () => {
    const r = new LessonTipUxSpec().run(world({ 'later-tip': (h) => h.replace('class="cx-back" aria-label="Back"', 'class="cx-back"') }));
    expect(r.problems.join(' ')).toContain('back arrow');
  });
  it('fails when the first tip has a back arrow of its own (the arrow of the header is the one)', () => {
    const r = new LessonTipUxSpec().run(world({ main: (h) => h.replace('<h1', '<button type="button" class="cx-back" aria-label="Back"></button><h1') }));
    expect(r.problems.join(' ')).toContain('first tip');
  });
  it('fails when the Continue button is missing', () => {
    const r = new LessonTipUxSpec().run(world({ main: (h) => h.replace('>Continue</button>', '></button>') }));
    expect(r.problems.join(' ')).toContain('Continue');
  });
  it('fails when the notice of skipped tips loses a button', () => {
    const r = new LessonTipUxSpec().run(world({ 'skipped-tips-offered-again': (h) => h.replace('Not now', '') }));
    expect(r.problems.join(' ')).toContain('Not now');
  });
  it('fails when a class that the HF page does not have is used', () => {
    const r = new LessonTipUxSpec().run(world({ main: (h) => h.replace('cx-title', 'cx-title fancy') }));
    expect(r.problems.join(' ')).toContain('fancy');
  });
  it('fails when a text of the HF page is missing from the screen', () => {
    const r = new LessonTipUxSpec().run(world({ 'picture-slow-to-load': (h) => h.replace('The picture is slow to load.', 'Slow.') }));
    expect(r.problems.join(' ')).toContain('The picture is slow to load.');
  });
  it('fails when a button can be reached out of the tab order, or a fixed width is wider than a narrow phone', () => {
    const tab = new LessonTipUxSpec().run(world({ main: (h) => h.replace('<h1', '<h1 tabindex="3"') }));
    expect(tab.problems.join(' ')).toContain('tab order');
    const wide = new LessonTipUxSpec().run(world({ main: (h) => h.replace('<h1', '<h1 style="width:480px"') }));
    expect(wide.problems.join(' ')).toContain('wider than a narrow phone');
  });
  it('fails when English is left in the Hindi state, or a Hindi text is missing', () => {
    const left = new LessonTipUxSpec().run(world({ 'hindi-text': (h) => `${h}Continue` }));
    expect(left.problems.join(' ')).toContain('English text "Continue"');
    const missing = new LessonTipUxSpec().run(world({}, ['no such Hindi text']));
    expect(missing.problems.join(' ')).toContain('Hindi text "no such Hindi text" is missing');
  });
});
