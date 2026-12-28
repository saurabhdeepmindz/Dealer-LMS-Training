/**
 * @file    education-tip-ux-spec.spec.ts
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-IN-01
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: runs the UX walk of the Education tip screen (tests/ux/education-tip.ux.spec.ts) on the built screen against the HF page, and proves the walk fails when the control it walks is taken away (a red point without a name, a note that cannot be closed, the picker without its state, red points on general tips, the Hindi text).
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LessonTipPage } from '@/features/programme/components/LessonTipPage';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { LessonRead } from '@/features/programme/hooks/useLesson';
import type { LessonTip, LessonVehicle, LessonView } from '@/features/programme/services/lesson.service';
import type { VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { lessonTextHi } from '@/resources/hi/programme-lesson';
import { EducationTipUxSpec, type EducationTipState, type EducationTipWorld } from '../../ux/education-tip.ux.spec';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';

const POINTS = [{ id: 'p1', title: 'Front brake lever', note: 'Squeeze it with two fingers.' }, { id: 'p2', title: 'Rear brake pedal', note: 'Press it with your right foot.' }];
const COVERED: LessonVehicle = { general: false, modelId: 'm1', name: 'Hero Splendor+', pictureId: 'pic1', points: POINTS };
const GENERAL: LessonVehicle = { general: true, reason: 'not-covered', modelId: null, points: [] };
const EN = { heading: 'Your brakes', text: 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.', alt: 'Front brake and rear brake of the vehicle', gen: 'A generic motorcycle, front brake and tyre' };
const HI = { heading: 'आपके ब्रेक', text: 'जानें कौन सा लीवर किस पहिये का ब्रेक है। दोनों ब्रेक साथ लगाएँ, और गीली सड़क पर पहले से ब्रेक लगाना शुरू करें।', alt: 'आगे और पीछे का ब्रेक', gen: 'आगे और पीछे का ब्रेक' };
const lesson = (c: typeof EN, name: string, vehicle: LessonVehicle, n: number, l: 'en' | 'hi'): LessonView => ({
  lessonId: 'e1', stageId: 'e', name, tipCount: n, language: l, complete: false, rewardLink: null, vehicle,
  tips: Array.from({ length: n }, (_, i): LessonTip => ({ index: i, kind: 'text', heading: i === 0 ? c.heading : `Heading ${i + 1}`, text: i === 0 ? c.text : `Text ${i + 1}`, usedLanguage: l, pictureAddress: 'https://files.example.test/v.jpg', pictureAlt: i === 0 ? (vehicle.general ? c.gen : c.alt) : `Alt ${i + 1}`, aiGenerated: false, clipAddress: null, readAloud: true, state: 'not_started' })),
});
const MODELS: VehicleModelPage = { models: [{ modelId: 'm1', name: 'Hero Splendor+', covered: true }], nextCursor: null };

const CASES: Record<EducationTipState, { l: 'en' | 'hi'; lesson: LessonView; point?: string | null }> = {
  main: { l: 'en', lesson: lesson(EN, 'Education: know your bike', COVERED, 4, 'en') },
  'model-not-covered-general-tips': { l: 'en', lesson: lesson(EN, 'Education: know your bike', GENERAL, 3, 'en') },
  'hindi-text': { l: 'hi', lesson: lesson(HI, 'शिक्षा: अपनी बाइक को जानें', COVERED, 4, 'hi') },
  'point-note-open': { l: 'en', lesson: lesson(EN, 'Education: know your bike', COVERED, 4, 'en'), point: 'p1' },
};

async function build(state: EducationTipState): Promise<string> {
  const c = CASES[state];
  const loader = new ReadLoader<LessonRead>(async () => ({ kind: 'lesson', lesson: c.lesson }), () => undefined);
  const pickerLoader = new ReadLoader<VehicleModelPage>(async () => MODELS, () => undefined);
  await Promise.all([loader.load(), pickerLoader.load()]);
  const page = createElement(LessonTipPage, { stageId: 'e', lessonId: 'e1', store: new LanguageStore(mem(), c.l), lessonLoader: loader, pickerLoader, guide: new GuideCardStore(), initialPoint: c.point ?? null, pictureStatus: 'loading' });
  return renderToStaticMarkup(createElement(TenantProvider, { store: look }, page));
}

let markup: Record<EducationTipState, string>;
beforeAll(async () => {
  const states = Object.keys(CASES) as EducationTipState[];
  markup = Object.fromEntries(await Promise.all(states.map(async (s) => [s, await build(s)]))) as Record<EducationTipState, string>;
});

const world = (over: Partial<Record<EducationTipState, (html: string) => string>> = {}, hindi: readonly string[] = [lessonTextHi['lesson.continue']!, lessonTextHi['lesson.skip']!, 'सुझाव 1 / 4']): EducationTipWorld => ({
  built: (s) => (over[s] ? over[s]!(markup[s]) : markup[s]),
  reference: (s) => (s === 'point-note-open' ? '' : hfView(HF, s)),
  hindi,
  english: ['Continue', 'Skip', 'Tip 1 of', 'Which vehicle'],
});

describe('EducationTipUxSpec on the built Education tip screen', () => {
  it('walks the four UX states against the HF page and finds no problem', () => {
    const r = new EducationTipUxSpec().run(world());
    expect(r.problems).toEqual([]);
    expect(r.ok).toBe(true);
  });
  it('compares the texts of the HF page in order and the classes for the main state and the general tips', () => {
    const spec = new EducationTipUxSpec();
    for (const s of ['main', 'model-not-covered-general-tips'] as const) expect(spec.compare(s, markup[s], hfView(HF, s))).toEqual([]);
  });
});

describe('EducationTipUxSpec fails when the control it walks is taken away', () => {
  it('fails when a red point has no name', () => {
    const r = new EducationTipUxSpec().run(world({ main: (h) => h.replaceAll('aria-label="Front brake lever"', '') }));
    expect(r.problems.join(' ')).toContain('red point');
  });
  it('fails when the open note cannot be closed or does not show its text', () => {
    const closed = new EducationTipUxSpec().run(world({ 'point-note-open': (h) => h.replace('>Close</button>', '></button>') }));
    expect(closed.problems.join(' ')).toContain('close');
    const empty = new EducationTipUxSpec().run(world({ 'point-note-open': (h) => h.replace('Squeeze it with two fingers.', '') }));
    expect(empty.problems.join(' ')).toContain('note');
  });
  it('fails when the picker button loses its state for assistive tools', () => {
    const r = new EducationTipUxSpec().run(world({ main: (h) => h.replace(/class="cx-link" aria-expanded="(true|false)"/, 'class="cx-link"') }));
    expect(r.problems.join(' ')).toContain('picker');
  });
  it('fails when general tips show red points or lose the notice', () => {
    const spots = new EducationTipUxSpec().run(world({ 'model-not-covered-general-tips': (h) => h.replace('<div class="cx-pic"', '<button type="button" class="cx-spot"><i></i></button><div class="cx-pic"') }));
    expect(spots.problems.join(' ')).toContain('general tips');
    const notice = new EducationTipUxSpec().run(world({ 'model-not-covered-general-tips': (h) => h.replace('We do not have tips for your model yet.', '') }));
    expect(notice.problems.join(' ')).toContain('We do not have tips for your model yet.');
  });
  it('fails when the Continue button is missing', () => {
    const r = new EducationTipUxSpec().run(world({ main: (h) => h.replace('>Continue</button>', '></button>') }));
    expect(r.problems.join(' ')).toContain('Continue');
  });
  it('fails when a class that the HF page does not have is used, or a text is missing', () => {
    const cls = new EducationTipUxSpec().run(world({ main: (h) => h.replace('cx-title', 'cx-title fancy') }));
    expect(cls.problems.join(' ')).toContain('fancy');
    const text = new EducationTipUxSpec().run(world({ main: (h) => h.replace('Your brakes', 'Brakes') }));
    expect(text.problems.join(' ')).toContain('Your brakes');
  });
  it('fails when the bar loses its labels, the tab order is changed or a width is wider than a narrow phone', () => {
    const bar = new EducationTipUxSpec().run(world({ main: (h) => h.replaceAll('<span class="sr-only">This tip</span>', '') }));
    expect(bar.problems.join(' ')).toContain('label');
    const tab = new EducationTipUxSpec().run(world({ main: (h) => h.replace('<h1', '<h1 tabindex="2"') }));
    expect(tab.problems.join(' ')).toContain('tab order');
    const wide = new EducationTipUxSpec().run(world({ main: (h) => h.replace('<h1', '<h1 style="width:500px"') }));
    expect(wide.problems.join(' ')).toContain('wider than a narrow phone');
  });
  it('fails when English is left in the Hindi state, or a Hindi text is missing', () => {
    const left = new EducationTipUxSpec().run(world({ 'hindi-text': (h) => `${h}Continue` }));
    expect(left.problems.join(' ')).toContain('English text "Continue"');
    const missing = new EducationTipUxSpec().run(world({}, ['no such Hindi text']));
    expect(missing.problems.join(' ')).toContain('Hindi text "no such Hindi text" is missing');
  });
});
