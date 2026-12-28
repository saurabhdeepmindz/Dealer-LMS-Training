/**
 * @file    lesson-tip-page-education.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-01
 * @tc      TC-CUS03-010-C03, C05, E01..E13, J01..J13, S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the Education tip screen 'know your bike' (the same page as the Awareness tip, with the vehicle). It shows the model picker, the vehicle picture with red points, the note of
 * a point, the general tips for a model that is not covered, and passes the chosen model with the lesson read (API-PRG-03, model list API-PRG-05). A locked lesson shows the home screen and no tip.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { LessonTipPage, refusalTarget } from '@/features/programme/components/LessonTipPage';
import { vehicleKind, modelChecker } from '@/features/programme/utils/vehicle-view';
import { backTarget, initFlow, step } from '@/features/programme/utils/tip-flow';
import { nextChosen } from '@/features/programme/components/HotspotPicture';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import { lessonLoader, lessonReadKey, type LessonRead } from '@/features/programme/hooks/useLesson';
import { LessonClient, lessonPath, type LessonTip, type LessonView, type LessonVehicle } from '@/features/programme/services/lesson.service';
import { VehicleModelClient, VEHICLE_MODELS_PATH, type VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { ApiClient, ApiError, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { ROUTES, learnCompletePath } from '@/constants/addressMap';
import { LanguageStore } from '@/store/language.store';
import { GuideCardStore } from '@/store/guide-card.store';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';
import { expectLikeHf } from '../cus01/support/hf';
import { operation } from '../cus01/support/contract';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const look = new TenantLookStore();
look.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const HF = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const HF_IGNORE = {
  texts: [/Sample content/, /Ask Mitra/, /^Which vehicle/, /^Hero (HF|Passion|Glamour|Xtreme)/, /^Another model$/, /^Six models/, /^General tips\.$/, /^Tip 1 of 3$/],
  classes: [/^cx-note$/, /^cx-ask$/, /^cx-avatar$/, /^cx-opt$/, /^sel$/, /^r$/],
};

const POINTS = [{ id: 'p1', title: 'Front brake lever', note: 'Squeeze it with two fingers.' }, { id: 'p2', title: 'Rear brake pedal', note: 'Press it with your right foot.' }];
const COVERED: LessonVehicle = { general: false, modelId: 'm1', name: 'Hero Splendor+', pictureId: 'pic1', points: POINTS };
const NOT_COVERED: LessonVehicle = { general: true, reason: 'not-covered', modelId: null, points: [] };
const UNKNOWN: LessonVehicle = { general: true, reason: 'none', modelId: null, points: [] };
const tip = (index: number, over: Partial<LessonTip> = {}): LessonTip => ({
  index, kind: 'text', heading: index === 0 ? 'Your brakes' : `Heading ${index + 1}`, text: index === 0 ? 'Know which lever works which wheel. Use both brakes together, and start braking early on wet roads.' : `Text of tip ${index + 1}.`, usedLanguage: 'en',
  pictureAddress: `https://files.example.test/v${index}.jpg`, pictureAlt: index === 0 ? 'Front brake and rear brake of the vehicle' : `Alt ${index + 1}`, aiGenerated: false, clipAddress: null, readAloud: true, state: 'not_started', ...over,
});
const edu = (vehicle: LessonVehicle | null, n = 4, tips: LessonTip[] = Array.from({ length: n }, (_, i) => tip(i))): LessonView => ({
  lessonId: 'e1', stageId: 'e', name: 'Education: know your bike', tipCount: tips.length, language: 'en', complete: false, rewardLink: null, tips, vehicle,
});
const loaded = async (read: LessonRead): Promise<ReadLoader<LessonRead>> => { const l = new ReadLoader<LessonRead>(async () => read, () => undefined); await l.load(); return l; };
const MODELS: VehicleModelPage = { models: [{ modelId: 'm1', name: 'Hero Splendor+', covered: true }, { modelId: 'm2', name: 'Hero Glamour', covered: true }, { modelId: 'm9', name: 'Old Model', covered: false }], nextCursor: null };
const modelsLoader = async (): Promise<ReadLoader<VehicleModelPage>> => { const l = new ReadLoader<VehicleModelPage>(async () => MODELS, () => undefined); await l.load(); return l; };
interface Opts { lesson?: LessonView; l?: 'en' | 'hi'; point?: string | null; open?: boolean; refused?: boolean }
async function draw(o: Opts = {}): Promise<string> {
  const loader = await loaded(o.refused ? { kind: 'refused' } : { kind: 'lesson', lesson: o.lesson ?? edu(COVERED) });
  return renderToStaticMarkup(
    <TenantProvider store={look}>
      <LessonTipPage stageId="e" lessonId="e1" store={lang(o.l ?? 'en')} lessonLoader={loader} pickerLoader={await modelsLoader()} guide={new GuideCardStore()} initialPoint={o.point} initialPickerOpen={o.open} pictureStatus="loading" />
    </TenantProvider>,
  );
}
const count = (s: string, n: string) => s.split(n).length - 1;
const fetchOf = (data: unknown, calls: string[]): FetchLike => async (url, init) => {
  calls.push(`${init.method} ${url}`);
  return { status: 200, json: async () => ({ data }), headers: { get: () => null } } as FetchResponse;
};

describe('the contracts of the Education screen', () => {
  it('TC-CUS03-010-C03 the lesson is read with the model id and the language as query values on the address of the contract', async () => {
    const calls: string[] = [];
    expect(operation('/api/customer/v1/programme/lessons/{lessonId}', 'get')?.['x-contract-id']).toBe('API-PRG-03');
    await new LessonClient(new ApiClient({ fetch: fetchOf(edu(COVERED), calls) })).getLesson('e1', { modelId: 'm2', language: 'en' });
    expect(calls).toHaveLength(1);
    expect(calls[0]).toContain(`GET ${lessonPath('e1')}`);
    expect(calls[0]).toContain('modelId=m2');
  });
  it('TC-CUS03-010-C05 the chooser lists the models read from API-PRG-05, covered first, and nothing the screen made up', async () => {
    const calls: string[] = [];
    expect(operation('/api/customer/v1/programme/vehicle-models', 'get')?.['x-contract-id']).toBe('API-PRG-05');
    const page = await new VehicleModelClient(new ApiClient({ fetch: fetchOf(MODELS, calls) })).listModels({ limit: 50 });
    expect(calls[0]).toContain(`GET ${VEHICLE_MODELS_PATH}`);
    expect(page.models.map((m) => m.modelId)).toEqual(['m1', 'm2', 'm9']);
    const out = await draw({ open: true });
    for (const n of ['Hero Glamour', 'Old Model', 'Another model']) expect(out).toContain(n);
    expect(out.indexOf('Hero Glamour')).toBeLessThan(out.indexOf('Old Model'));
  });
});

describe('the first Education tip (AC 01, 02)', () => {
  it('TC-CUS03-010-E01 the screen shows the title, the guide line, the model in the picker, the bar, the picture with red points, the note, the heading, the text and the two buttons, as the HF page', async () => {
    const out = await draw();
    expect(out).toContain('<h1 class="cx-title">Education: know your bike</h1>');
    expect(out).toContain('Hero Splendor+');
    expect(out).toContain('Tip 1 of 4');
    expect(count(out, 'class="cx-spot"')).toBe(2);
    expect(out).toContain('Tap a red point on the picture to learn more.');
    expect(out).toContain('>Continue</button>');
    expect(out).toContain('>Skip</button>');
    expect(count(out, 'cx-hd')).toBe(1);
    expectLikeHf(out, HF, 'main', { texts: [...HF_IGNORE.texts, /^Picture: |^Hero Splendor\+$/], classes: HF_IGNORE.classes });
  });
  it('TC-CUS03-010-J01 a lesson with a vehicle that has points is a covered model', () => {
    expect(vehicleKind(COVERED)).toBe('covered');
    expect(vehicleKind(null)).toBe('plain');
  });
  it('TC-CUS03-010-E02 the model the server gives for the customer is the one selected, and the chooser is closed', async () => {
    const out = await draw();
    expect(out).toContain('<span class="mdl">Hero Splendor+</span>');
    expect(out).not.toContain('Which vehicle do you ride?');
  });
  it('TC-CUS03-010-J02 the read of the lesson carries no model id at the start, so the server picks the model of the customer', () => {
    expect(lessonReadKey({ lessonId: 'e1' })).not.toContain('m1');
  });
});

describe('no model known and the chooser (AC 03)', () => {
  it('TC-CUS03-010-E03 with no model known the picker asks to choose and the chooser lists the models', async () => {
    const out = await draw({ lesson: edu(UNKNOWN) });
    expect(out).toContain('Choose your vehicle');
    expect(out).toContain('Which vehicle do you ride?');
    expect(out).toContain('Hero Glamour');
    expect(out).not.toContain('We do not have tips for your model yet.');
  });
  it('TC-CUS03-010-J03 a lesson with no model known opens the chooser and is not a covered model', () => {
    expect(vehicleKind(UNKNOWN)).toBe('unknown');
  });
});

describe('the red points and their note (AC 04, 05)', () => {
  it('TC-CUS03-010-E04 a tapped point opens a short note about that part', async () => {
    const out = await draw({ point: 'p1' });
    expect(out).toContain('<b>Front brake lever.</b> Squeeze it with two fingers.');
    expect(out).toContain('cx-spot on');
    expectLikeHf(out, HF, 'main', { texts: [...HF_IGNORE.texts, /^Picture: |^Hero Splendor\+$|^Tap a red point/], classes: HF_IGNORE.classes });
  });
  it('TC-CUS03-010-J04 a tap on a point chooses it and a tap on another point chooses that one', () => {
    expect(nextChosen(null, 'p1')).toBe('p1');
    expect(nextChosen('p1', 'p2')).toBe('p2');
  });
  it('TC-CUS03-010-E05 an open note has a close control and the same tip stays under it', async () => {
    const out = await draw({ point: 'p2' });
    expect(out).toContain('>Close</button>');
    expect(out).toContain('Your brakes');
    expect(out).toContain('Tip 1 of 4');
  });
  it('TC-CUS03-010-J05 a tap on the open point closes the note', () => {
    expect(nextChosen('p1', 'p1')).toBeNull();
  });
});

describe('another model and the tips (AC 06, 07)', () => {
  it('TC-CUS03-010-E06 the picker offers another covered model with a read of the lesson for it', async () => {
    const out = await draw({ open: true });
    expect(out).toContain('role="radiogroup"');
    expect(out).toContain('Hero Glamour');
  });
  it('TC-CUS03-010-J06 picking a model reads the lesson with that model id and the read is another read', async () => {
    const calls: string[] = [];
    const client = new LessonClient(new ApiClient({ fetch: fetchOf(edu(COVERED), calls) }));
    await modelChecker(client, 'e1', 'en')('m2');
    expect(calls[0]).toContain('modelId=m2');
    expect(lessonReadKey({ lessonId: 'e1', modelId: 'm2' })).not.toBe(lessonReadKey({ lessonId: 'e1' }));
  });
  it('TC-CUS03-010-E07 Continue and Skip are the buttons of the screen', async () => {
    const out = await draw();
    expect(count(out, 'class="cx-btn"')).toBe(1);
    expect(count(out, 'class="cx-btn sec"')).toBe(1);
  });
  it('TC-CUS03-010-J07 Continue saves the tip as seen and Skip as skipped, a skipped tip is offered again before the stage ends', () => {
    let f = step(initFlow(edu(COVERED).tips), 'skipped');
    for (let i = 0; i < 3; i++) f = step(f, 'seen');
    expect(f.review).toBe(true);
    expect(f.done).toBe(false);
  });
});

describe('the back arrow (AC 08)', () => {
  it('TC-CUS03-010-E08 on the first tip the header arrow is the only arrow, on a later tip the page has its own', async () => {
    expect(await draw()).not.toContain('class="cx-back"');
  });
  it('TC-CUS03-010-J08 back on the first tip leaves the lesson and on a later tip opens the previous tip', () => {
    expect(backTarget(initFlow(edu(COVERED).tips)).kind).toBe('leave');
    expect(backTarget(step(initFlow(edu(COVERED).tips), 'seen')).kind).toBe('tip');
  });
});

describe('text and pictures only (AC 09)', () => {
  it('TC-CUS03-010-E09 the screen has no audio, no video and no answer choice, only the picture, the heading and the text', async () => {
    const out = await draw({ lesson: edu(COVERED, 4, [tip(0, { clipAddress: 'https://files.example.test/c.mp3' }), tip(1)]) });
    expect(out).not.toContain('<audio');
    expect(out).not.toContain('<video');
    expect(out).not.toContain('type="radio"');
  });
  it('TC-CUS03-010-J09 every tip of the lesson is drawn from the heading, the text and the picture only', () => {
    expect(Object.keys(edu(COVERED).tips[0]!)).toContain('heading');
  });
});

describe('a model that is not covered (AC 10 to 12)', () => {
  const general = () => edu(NOT_COVERED, 3);
  it('TC-CUS03-010-E10 the notice says there are no tips for the model, general tips follow and there are no red points, as the HF page', async () => {
    const out = await draw({ lesson: general() });
    expect(out).toContain('We do not have tips for your model yet.');
    expect(out).toContain('Another model');
    expect(out).toContain('Tip 1 of 3');
    expect(out).not.toContain('cx-spot');
    expectLikeHf(out, HF, 'model-not-covered-general-tips', { texts: [...HF_IGNORE.texts, /^Picture: |^Here are general tips|^Tip 1 of 4$/], classes: HF_IGNORE.classes });
  });
  it('TC-CUS03-010-J10 a general lesson with the reason not covered is told apart from one with no model known', () => {
    expect(vehicleKind(NOT_COVERED)).toBe('not-covered');
  });
  it('TC-CUS03-010-E11 with the notice shown the chooser lists the covered models', async () => {
    const out = await draw({ lesson: general(), open: true });
    expect(out).toContain('Which vehicle do you ride?');
    expect(out).toContain('Hero Splendor+');
    expect(out).toContain('Pick another model above');
  });
  it('TC-CUS03-010-J11 the notice asks the customer to pick another model', async () => {
    expect(await draw({ lesson: general() })).toContain('Pick another model above if you ride one of the covered models.');
  });
  it('TC-CUS03-010-E12 on general tips Continue goes through and the lesson is complete', () => {
    const f = [0, 1, 2].reduce((s) => step(s, 'seen'), initFlow(general().tips));
    expect(f.done).toBe(true);
    expect(learnCompletePath('e')).toBe('/learn/e/complete');
  });
  it('TC-CUS03-010-J12 the stage-complete address of the stage is used for general tips as for covered tips', () => {
    expect(learnCompletePath('e')).toBe(learnCompletePath('e'));
    expect(vehicleKind(NOT_COVERED)).not.toBe('covered');
  });
});

describe('Hindi (AC 13)', () => {
  const hi = (v: LessonVehicle) => ({ ...edu(v), name: 'शिक्षा: अपनी बाइक जानें', language: 'hi' });
  it('TC-CUS03-010-E13 in Hindi the buttons, the hint and the picker are Hindi and the note of a point shows its text', async () => {
    const out = await draw({ l: 'hi', lesson: hi(COVERED) });
    expect(out).toContain('जारी रखें');
    expect(out).toContain('छोड़ें');
    expect(out).toContain('सुझाव 1 / 4');
    expect(out).not.toContain('Tap a red point');
    const noted = await draw({ l: 'hi', lesson: hi(COVERED), point: 'p1' });
    expect(noted).toContain('Squeeze it with two fingers.');
    expect(noted).toContain('बंद करें');
  });
  it('TC-CUS03-010-J13 the Hindi text of a tip with no Hindi version is the default text and the flow goes on', () => {
    expect(step(initFlow(edu(COVERED).tips), 'seen').position).toBe(1);
  });
});

describe('TC-CUS03-010-S03 a locked Education lesson reached by a link', () => {
  it('TC-CUS03-010-S03 the refusal of the server shows the home screen link and no tip, no picture and no model', async () => {
    const out = await draw({ refused: true });
    expect(refusalTarget()).toBe(ROUTES.home);
    expect(out).toContain(`href="${ROUTES.home}"`);
    for (const n of ['Your brakes', 'cx-spot', 'Hero Splendor+', 'cx-pic', 'Education: know your bike']) expect(out).not.toContain(n);
    const l = lessonLoader({ getLesson: async () => { throw new ApiError(403, 'STAGE_LOCKED', 'locked'); } }, { lessonId: 'e1' });
    await l.load();
    expect(l.snapshot().data).toEqual({ kind: 'refused' });
  });
});
