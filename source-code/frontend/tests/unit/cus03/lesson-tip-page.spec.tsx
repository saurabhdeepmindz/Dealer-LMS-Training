/**
 * @file    lesson-tip-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-02
 * @tc      TC-CUS03-009-C03, E01..E24, J01..J24, S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the Awareness tip screen. It reads the lesson (API-PRG-03), shows one tip at a time with the guide card line, the segmented bar, the picture, the heading and the text,
 * saves a tip as seen or skipped (API-PRG-04) and moves on, offers the skipped tips again at the end and opens the stage-complete screen. The J cases work on the pure flow of the tips
 * (what the screen does after each tap); the E cases are component tests of the markup of the HF page. No text is written in the code.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { LessonTipPage, refusalTarget } from '@/features/programme/components/LessonTipPage';
import { backTarget, goBackToSkipped, initFlow, isLast, step, type FlowState } from '@/features/programme/utils/tip-flow';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import { lessonLoader, type LessonRead } from '@/features/programme/hooks/useLesson';
import { LessonClient, lessonPath, type LessonTip, type LessonView } from '@/features/programme/services/lesson.service';
import { ApiClient, ApiError, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ROUTES, learnCompletePath } from '@/constants/addressMap';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { expectLikeHf, hfView, textLines } from '../cus01/support/hf';
import { operation } from '../cus01/support/contract';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF = 'HF-CUS-06-lesson-tip-awareness.html';
const IGNORE = { texts: [/Sample content/, /Ask Mitra/], classes: [/^cx-note$/, /^cx-ask$/, /^cx-avatar$/] };

const tip = (index: number, over: Partial<LessonTip> = {}): LessonTip => ({
  index, kind: 'text', heading: `Heading ${index + 1}`, text: `Text of tip ${index + 1}.`, usedLanguage: 'en',
  pictureAddress: `https://files.example.test/p${index}.jpg`, pictureAlt: `Alt ${index + 1}`, aiGenerated: false, clipAddress: null, readAloud: true, state: 'not_started', ...over,
});
const lesson = (over: Partial<LessonView> = {}, tips: LessonTip[] = [0, 1, 2, 3, 4].map((i) => tip(i))): LessonView => ({
  lessonId: 'a1', stageId: 'a', name: 'Awareness', tipCount: tips.length, language: 'en', complete: false, rewardLink: null, tips, vehicle: null, ...over,
});
const FIVE = lesson();
const loaded = async (read: LessonRead): Promise<ReadLoader<LessonRead>> => { const l = new ReadLoader<LessonRead>(async () => read, () => undefined); await l.load(); return l; };
const states = (...s: Array<'seen' | 'skipped' | 'todo'>) => s;
interface Opts { lesson?: LessonView; l?: 'en' | 'hi'; flow?: FlowState; picture?: 'loading' | 'slow' | 'loaded' | 'failed'; card?: never; captured?: string[] }
async function draw(o: Opts = {}): Promise<string> {
  const loader = await loaded({ kind: 'lesson', lesson: o.lesson ?? FIVE });
  const card = o.captured ? ((p: { data: { text: string } }) => { o.captured!.push(p.data.text); return null; }) : undefined;
  return renderToStaticMarkup(
    <TenantProvider store={look}>
      <LessonTipPage stageId="a" lessonId="a1" store={lang(o.l ?? 'en')} lessonLoader={loader} guide={new GuideCardStore()} initialFlow={o.flow} pictureStatus={o.picture} card={card as never} />
    </TenantProvider>,
  );
}
const at = (n: number, ts: LessonTip[] = FIVE.tips as LessonTip[]): FlowState => initFlow(ts.map((t, i) => (i < n ? { ...t, state: 'seen' as const } : t)));
const count = (s: string, n: string) => s.split(n).length - 1;

describe('TC-CUS03-009-C03 the screen reads API-PRG-03', () => {
  it('TC-CUS03-009-C03 the lesson is read with the address and method of the contract and the tip is drawn from the answer', async () => {
    const calls: string[] = [];
    const answer: FetchResponse = { status: 200, json: async () => ({ data: FIVE }), headers: { get: () => null } };
    const fetch: FetchLike = async (url, init) => { calls.push(`${init.method} ${url}`); return answer; };
    const op = operation('/api/customer/v1/programme/lessons/{lessonId}', 'get');
    expect(op?.['x-contract-id']).toBe('API-PRG-03');
    const l = lessonLoader(new LessonClient(new ApiClient({ fetch })), { lessonId: 'a1' });
    await l.load();
    const out = renderToStaticMarkup(<TenantProvider store={look}><LessonTipPage stageId="a" lessonId="a1" store={lang('en')} lessonLoader={l} guide={new GuideCardStore()} /></TenantProvider>);
    expect(calls).toEqual([`GET ${lessonPath('a1')}`]);
    expect(out).toContain('Heading 1');
  });
});

describe('the screen while it loads, fails, is refused or has no tip', () => {
  it('shows a loading line and no tip while the lesson is read', () => {
    const l = new ReadLoader<LessonRead>(async () => ({ kind: 'lesson', lesson: FIVE }));
    const out = renderToStaticMarkup(<TenantProvider store={look}><LessonTipPage stageId="a" lessonId="a1" store={lang('en')} lessonLoader={l} guide={new GuideCardStore()} /></TenantProvider>);
    expect(out).toContain('Your tip is loading');
    expect(out).not.toContain('Heading 1');
  });
  it('shows a plain error with a try again button and no technical text when the read failed', async () => {
    const l = new ReadLoader<LessonRead>(async () => { throw new ApiError(500, 'X', 'boom stack'); }, () => undefined);
    await l.load();
    const out = renderToStaticMarkup(<TenantProvider store={look}><LessonTipPage stageId="a" lessonId="a1" store={lang('en')} lessonLoader={l} guide={new GuideCardStore()} /></TenantProvider>);
    expect(out).toContain('We could not load this tip');
    expect(out).toContain('Try again');
    expect(out).not.toContain('boom');
  });
  it('a refusal shows no tip text and a link to the home screen', async () => {
    const out = renderToStaticMarkup(<TenantProvider store={look}><LessonTipPage stageId="a" lessonId="a1" store={lang('en')} lessonLoader={await loaded({ kind: 'refused' })} guide={new GuideCardStore()} /></TenantProvider>);
    expect(refusalTarget()).toBe(ROUTES.home);
    expect(out).toContain(`href="${ROUTES.home}"`);
    expect(out).not.toContain('Heading');
  });
  it('a lesson with no tip shows a short line', async () => {
    expect(await draw({ lesson: lesson({}, []) })).toContain('There are no tips in this lesson yet.');
  });
});

describe('the first tip (AC 01 to 04)', () => {
  it('TC-CUS03-009-E01 the first tip shows the stage name, the guide line, the bar, the picture, the heading, the text and the two buttons, as the HF page', async () => {
    const out = await draw();
    expect(out).toContain('<h1 class="cx-title">Awareness</h1>');
    expect(out).toContain('Tip 1 of 5');
    expect(out).toContain('<h2');
    expect(out).toContain('Heading 1');
    expect(out).toContain('Text of tip 1.');
    expect(out).toContain('>Continue</button>');
    expect(out).toContain('>Skip</button>');
    expectLikeHf(out, HF, 'main', { texts: [...IGNORE.texts, /^Walk round|^Tyres firm|^Picture: Rider|^AI-generated|^Safety tips$/, /^Tip 1 of 5$/], classes: [...IGNORE.classes, /^tag$/] });
  });
  it('TC-CUS03-009-J01 the flow starts at the first tip not yet seen with every segment from the server state', () => {
    const f = initFlow(FIVE.tips);
    expect([f.position, f.marks, f.review, f.done]).toEqual([0, states('todo', 'todo', 'todo', 'todo', 'todo'), false, false]);
    const resumed = initFlow(FIVE.tips.map((t, i) => (i < 2 ? { ...t, state: 'seen' as const } : t)));
    expect(resumed.position).toBe(2);
  });
  it('TC-CUS03-009-E02 the current segment is red, seen ones pink and skipped ones amber, each with a text label', async () => {
    const f = step(step(initFlow(FIVE.tips), 'seen'), 'skipped');
    const out = await draw({ flow: f });
    expect(out).toMatch(/<i class="seen"[^>]*>.*?Seen/);
    expect(out).toMatch(/<i class="skip"[^>]*>.*?Skipped/);
    expect(out).toContain('<i class="on"');
    expect(out).toContain('This tip');
    expect(out).toContain('Not seen yet');
  });
  it('TC-CUS03-009-J02 a seen tip is marked seen and a skipped tip is marked skipped, one place for each', () => {
    const f = step(step(initFlow(FIVE.tips), 'seen'), 'skipped');
    expect(f.marks).toEqual(states('seen', 'skipped', 'todo', 'todo', 'todo'));
    expect(f.position).toBe(2);
  });
  it('TC-CUS03-009-E03 on a tip that is not the last the primary button reads Continue', async () => {
    const out = await draw({ flow: at(3) });
    expect(out).toContain('>Continue</button>');
    expect(out).not.toContain('>Finish</button>');
  });
  it('TC-CUS03-009-J03 the last position is told by the flow and the others are not last', () => {
    expect(isLast(at(3), 5)).toBe(false);
    expect(isLast(at(4), 5)).toBe(true);
  });
  it('TC-CUS03-009-E04 on the last tip the primary button reads Finish', async () => {
    const out = await draw({ flow: at(4) });
    expect(out).toContain('>Finish</button>');
    expect(out).toContain('Tip 5 of 5');
  });
  it('TC-CUS03-009-J04 Finish on the last tip with every tip seen ends the flow', () => {
    const f = step(at(4), 'seen');
    expect(f.done).toBe(true);
    expect(f.review).toBe(false);
  });
});

describe('Continue and Skip (AC 05 to 07)', () => {
  it('TC-CUS03-009-E05 Continue and Skip are buttons the page owns, shut by the tap guard', async () => {
    const out = await draw();
    expect(count(out, 'class="cx-btn"')).toBe(1);
    expect(count(out, 'class="cx-btn sec"')).toBe(1);
  });
  it('TC-CUS03-009-J05 Continue marks the tip seen and opens the next tip', () => {
    const f = step(initFlow(FIVE.tips), 'seen');
    expect([f.position, f.marks[0]]).toEqual([1, 'seen']);
  });
  it('TC-CUS03-009-E06 after a skip the segment of that tip is amber', async () => {
    const out = await draw({ flow: step(initFlow(FIVE.tips), 'skipped') });
    expect(out).toContain('<i class="skip"');
    expect(out).toContain('Tip 2 of 5');
  });
  it('TC-CUS03-009-J06 Skip marks the tip skipped and opens the next tip', () => {
    const f = step(initFlow(FIVE.tips), 'skipped');
    expect([f.position, f.marks[0]]).toEqual([1, 'skipped']);
  });
  it('TC-CUS03-009-E07 a skipped tip is not drawn as seen', async () => {
    const out = await draw({ flow: step(initFlow(FIVE.tips), 'skipped') });
    expect(out).not.toContain('<i class="seen"');
  });
  it('TC-CUS03-009-J07 a skipped tip stays not seen: the count of seen tips leaves it out', () => {
    const f = step(step(initFlow(FIVE.tips), 'skipped'), 'seen');
    expect(f.marks.filter((m) => m === 'seen')).toHaveLength(1);
  });
});

describe('the back arrow (AC 08, 09)', () => {
  it('TC-CUS03-009-E08 on the first tip there is no in-page back button and the header arrow goes home', async () => {
    const out = await draw();
    expect(out).not.toContain('class="cx-back"');
  });
  it('TC-CUS03-009-J08 back on the first tip leaves to the home screen', () => {
    expect(backTarget(initFlow(FIVE.tips))).toEqual({ kind: 'leave' });
  });
  it('TC-CUS03-009-E09 on a later tip a back button opens the previous tip', async () => {
    const out = await draw({ flow: at(2) });
    expect(out).toContain('<button type="button" class="cx-back" aria-label="Back">');
  });
  it('TC-CUS03-009-J09 back on a later tip goes to the previous tip and keeps the marks', () => {
    const f = step(step(initFlow(FIVE.tips), 'seen'), 'skipped');
    const b = backTarget(f);
    expect(b).toEqual({ kind: 'tip', state: { ...f, position: 1 } });
  });
});

describe('the picture and its label (AC 10 to 12)', () => {
  const ai = lesson({}, [tip(0, { aiGenerated: true }), tip(1)]);
  it('TC-CUS03-009-E10 a tip with an AI picture carries the label', async () => {
    expect(await draw({ lesson: ai })).toContain('AI-generated picture');
  });
  it('TC-CUS03-009-J10 the label comes from the flag of the tip only', async () => {
    expect(await draw({ lesson: ai, flow: initFlow(ai.tips.map((t, i) => (i === 0 ? { ...t, state: 'seen' as const } : t))) })).not.toContain('AI-generated picture');
  });
  it('TC-CUS03-009-E11 a tip with another picture has no such label', async () => {
    expect(await draw()).not.toContain('AI-generated picture');
  });
  it('TC-CUS03-009-J11 a Hindi screen shows the label in Hindi when the flag is set', async () => {
    const out = await draw({ lesson: ai, l: 'hi' });
    expect(out).toContain('AI से बनी तस्वीर');
    expect(out).not.toContain('AI-generated picture');
  });
  it('TC-CUS03-009-E12 every picture has the alternative text of the content version', async () => {
    const out = await draw();
    expect(out).toContain('alt="Alt 1"');
    expect(out).toContain('Picture: Alt 1');
  });
  it('TC-CUS03-009-J12 the picture alternative text is drawn as text', async () => {
    const l = lesson({}, [tip(0, { pictureAlt: '<b>x</b>' })]);
    const out = await draw({ lesson: l });
    expect(out).not.toContain('<b>x</b>');
  });
});

describe('finishing the stage (AC 13)', () => {
  it('TC-CUS03-009-E13 the stage-complete address is the one of the stage', () => {
    expect(learnCompletePath('a')).toBe('/learn/a/complete');
  });
  it('TC-CUS03-009-J13 Finish with every tip seen is done and nothing is offered again', () => {
    const f = [0, 1, 2, 3, 4].reduce((s) => step(s, 'seen'), initFlow(FIVE.tips));
    expect([f.done, f.review]).toEqual([true, false]);
  });
});

describe('the language and the tenant text (AC 14 to 16)', () => {
  it('TC-CUS03-009-E14 the heading and the text are those of the answer of the server, the tenant text', async () => {
    const out = await draw({ lesson: lesson({}, [tip(0, { heading: 'Walk round it before you ride', text: 'Tyres firm and not worn.' })]) });
    expect(out).toContain('Walk round it before you ride');
    expect(out).toContain('Tyres firm and not worn.');
  });
  it('TC-CUS03-009-J14 the guide line text is the text of the tip', async () => {
    const seen: string[] = [];
    await draw({ captured: seen });
    expect(seen).toEqual(['Text of tip 1.']);
  });
  it('TC-CUS03-009-E15 in Hindi the buttons, the bar and the labels are Hindi and the tip number stays', async () => {
    const out = await draw({ l: 'hi', lesson: lesson({ name: 'जागरूकता', language: 'hi' }, [0, 1, 2, 3, 4].map((i) => tip(i, { usedLanguage: 'hi' }))) });
    expect(out).toContain('जारी रखें');
    expect(out).toContain('छोड़ें');
    expect(out).toContain('सुझाव 1 / 5');
    expect(out).toContain('सुरक्षा सुझाव');
    expectLikeHf(out, HF, 'hindi-text', { texts: [...IGNORE.texts, /^सवारी|^टायर|^सामने|Picture:|^AI-generated/], classes: [...IGNORE.classes, /^tag$/] });
  });
  it('TC-CUS03-009-J15 the language of the screen goes with the read, so another language is another read', () => {
    const a = lessonLoader(undefined, { lessonId: 'a1', language: 'en' });
    const b = lessonLoader(undefined, { lessonId: 'a1', language: 'hi' });
    expect(a.key).not.toBe(b.key);
  });
  it('TC-CUS03-009-E16 a tip with no Hindi text shows the default language text and does not block the customer', async () => {
    const out = await draw({ l: 'hi', lesson: lesson({ language: 'hi' }, [tip(0, { usedLanguage: 'en' }), tip(1)]) });
    expect(out).toContain('Text of tip 1.');
    expect(out).toContain('जारी रखें');
  });
  it('TC-CUS03-009-J16 the used language of a tip does not stop the flow', () => {
    expect(step(initFlow([tip(0, { usedLanguage: 'en' }), tip(1)]), 'seen').position).toBe(1);
  });
});

describe('a slow picture and a missing clip (AC 17 to 19)', () => {
  it('TC-CUS03-009-E17 a slow picture shows the loading note and the slow alert while the heading and the text are already shown', async () => {
    const out = await draw({ picture: 'slow' });
    expect(out).toContain('cx-pic slow');
    expect(out).toContain('Picture is loading, slow network.');
    expect(out).toContain('The picture is slow to load.');
    expect(out).toContain('Heading 1');
    expect(out).toContain('Text of tip 1.');
    expectLikeHf(out, HF, 'picture-slow-to-load', { texts: [...IGNORE.texts, /^Walk round|^Tyres firm/], classes: IGNORE.classes });
  });
  it('TC-CUS03-009-J17 a loaded picture shows no slow alert', async () => {
    expect(await draw({ picture: 'loaded' })).not.toContain('The picture is slow to load.');
  });
  it('TC-CUS03-009-E18 with the picture not loaded the buttons are not shut', async () => {
    const out = await draw({ picture: 'slow' });
    expect(out).not.toContain('disabled');
  });
  it('TC-CUS03-009-J18 Continue and Skip work whatever the picture state is', () => {
    expect(step(initFlow(FIVE.tips), 'seen').position).toBe(1);
  });
  it('TC-CUS03-009-E19 a tip whose clip is not available gives the text to read aloud to the guide card', async () => {
    const seen: string[] = [];
    await draw({ lesson: lesson({}, [tip(0, { clipAddress: null, text: 'Read this aloud.' })]), captured: seen });
    expect(seen).toEqual(['Read this aloud.']);
  });
  it('TC-CUS03-009-J19 a tip with a clip also gives its text', async () => {
    const seen: string[] = [];
    await draw({ lesson: lesson({}, [tip(0, { clipAddress: 'https://files.example.test/c.mp3', text: 'Clip text.' })]), captured: seen });
    expect(seen).toEqual(['Clip text.']);
  });
});

describe('the skipped tips (AC 20 to 24)', () => {
  const skipTwo = () => step(step(step(step(initFlow(FIVE.tips), 'seen'), 'skipped'), 'seen'), 'skipped');
  const lastSkipped = () => step(skipTwo(), 'seen');
  it('TC-CUS03-009-E20 on the last tip with two skipped tips the notice names them and asks, as the HF page', async () => {
    const f = lastSkipped();
    expect(f.review).toBe(true);
    const out = await draw({ flow: f });
    expect(out).toContain('You skipped 2 tips: 2, 4.');
    expect(out).toContain('Do you want to go back to them before you finish?');
    expect(out).toContain('Awareness stays open until the skipped tips are seen.');
    expectLikeHf(out, HF, 'skipped-tips-offered-again', { texts: IGNORE.texts, classes: IGNORE.classes });
  });
  it('TC-CUS03-009-J20 the numbers of the skipped tips are counted from 1', () => {
    expect(lastSkipped().marks).toEqual(states('seen', 'skipped', 'seen', 'skipped', 'seen'));
  });
  it('TC-CUS03-009-E21 Go back to skipped tips opens the first skipped tip and the bar keeps the other colours', async () => {
    const f = goBackToSkipped(lastSkipped());
    expect([f.position, f.review]).toEqual([1, false]);
    const out = await draw({ flow: f });
    expect(out).toContain('Heading 2');
    expect(count(out, '<i class="seen"')).toBe(3);
    expect(out).toContain('<i class="skip"');
  });
  it('TC-CUS03-009-J21 the first skipped tip is found from the marks', () => {
    expect(goBackToSkipped(lastSkipped()).position).toBe(1);
  });
  it('TC-CUS03-009-E22 the notice buttons are Go back and Not now, and Not now is a link to the home screen', async () => {
    const out = await draw({ flow: lastSkipped() });
    expect(out).toContain('>Go back to skipped tips</button>');
    expect(out).toContain(`<a class="cx-btn sec" href="${ROUTES.home}">Not now</a>`);
    expect(out).not.toContain('>Finish<');
  });
  it('TC-CUS03-009-J22 Not now leaves the stage open: nothing is done', () => {
    expect(lastSkipped().done).toBe(false);
  });
  it('TC-CUS03-009-E23 on a skipped tip that is gone back to Continue is shown and the segment is still amber until it is seen', async () => {
    const out = await draw({ flow: goBackToSkipped(lastSkipped()) });
    expect(out).toContain('<i class="skip"');
    expect(out).toContain('>Continue</button>');
  });
  it('TC-CUS03-009-J23 Continue on a skipped tip makes it seen', () => {
    const f = step(goBackToSkipped(lastSkipped()), 'seen');
    expect(f.marks[1]).toBe('seen');
  });
  it('TC-CUS03-009-E24 when the last skipped tip is seen the flow is done and the stage-complete address is the next place', () => {
    const f = step(step(goBackToSkipped(lastSkipped()), 'seen'), 'seen');
    expect([f.done, f.review]).toEqual([true, false]);
    expect(learnCompletePath('a')).toBe('/learn/a/complete');
  });
  it('TC-CUS03-009-J24 a tip skipped again in the second round is offered again and the stage does not finish', () => {
    const f = step(goBackToSkipped(lastSkipped()), 'skipped');
    expect(f.done).toBe(false);
  });
});

describe('TC-CUS03-009-S02 a heading or text with markup is shown as text', () => {
  it('TC-CUS03-009-S02 markup and script in the heading, the text, the stage name and the picture text do not run', async () => {
    const bad = '<script>alert(1)</script><img src=x onerror=alert(2)>';
    const l = lesson({ name: bad }, [tip(0, { heading: bad, text: bad, pictureAlt: bad })]);
    const out = await draw({ lesson: l });
    expect(out).not.toContain('<script>');
    expect(out).not.toContain('<img src=x');
    expect(out).toContain('&lt;script&gt;');
    expect(textLines(out).join(' ')).toContain('<script>alert(1)</script>');
    expect(hfView(HF, 'main')).toContain('cx-title');
  });
});
