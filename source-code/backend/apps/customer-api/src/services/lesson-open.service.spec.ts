/**
 * @file    lesson-open.service.spec.ts
 * @module  Customer API
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-05
 * @tc      TC-CUS03-003-J01, TC-CUS03-003-J02, TC-CUS03-003-J03, TC-CUS03-003-J04, TC-CUS03-003-J05, TC-CUS03-003-J06, TC-CUS03-003-J07, TC-CUS03-003-J08, TC-CUS03-003-J09, TC-CUS03-003-J10, TC-CUS03-003-J11, TC-CUS03-003-J12, TC-CUS03-003-J13, TC-CUS03-003-J14, TC-CUS03-003-J15, TC-CUS03-003-S01, TC-CUS03-003-S02, TC-CUS03-003-S04, TC-CUS03-003-S06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonOpenService opens a lesson for a signed-in customer: it finds the lesson inside the tenant of the session (another tenant's lesson is not found), refuses a lesson of a stage that is not open before any tip is read, reads the lesson in the customer's language, checks the vehicle model when one is sent (no model or a model not covered gives general tips), adds the tip states of the customer and logs the event without any tip text, choice or child data; over the real content reader, stage lock, vehicle catalogue and tip store with in-memory stand-ins.
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { InMemoryLessonSource, LessonContentReader, TipLanguagePicker } from '@libs/content';
import type { PublishedLessonContent } from '@libs/content';
import { ContentLessonReader, InMemoryProgrammeSettings, InMemoryProgrammeSource, InMemoryStageStateRepository, InMemoryTipStateRepository, InMemoryVehicleModelSource, LessonLockedException, StageUnlockPolicy, VehicleModelCatalogue } from '@libs/learning';
import { LessonNotFoundException } from '@libs/content';
import { LessonOpenService } from './lesson-open.service.js';

const AT = '2026-12-28T10:00:00.000Z';
const SUM = 'a'.repeat(64);
const pic = (id: string, ai = false, alt: Record<string, string> = { en: 'Picture ' + id }) => ({ fileId: id, checksum: SUM, alt, aiGenerated: ai });
const choice = (id: string) => ({ choiceId: id, label: { en: 'Pick ' + id }, result: { en: 'Result ' + id } });
const part = (partId: string, order: number) => ({ partId, name: 'Lesson ' + partId, order });
const guide = ['Brakes', 'Tyres', 'Lamps and horn', 'Mirrors', 'Chain'];

const lessons: PublishedLessonContent[] = [
  { lessonId: 'l1', stageId: 's1', name: 'Inspection guide', defaultLanguage: 'en', vehicle: false, tips: guide.map((h, i) => ({ index: i, kind: 'tip' as const, heading: (i === 0 ? { en: h, hi: 'Hindi ' + h } : { en: h }) as Record<string, string>, text: (i === 0 ? { en: `Check the ${h}.`, hi: 'Hindi text' } : { en: `Check the ${h}.` }) as Record<string, string>, picture: pic('p' + i, i === 0), clip: { fileId: 'c' + i, checksum: SUM } })) },
  { lessonId: 'l2', stageId: 's1', name: 'Helmet', defaultLanguage: 'en', vehicle: false, tips: [
    { index: 0, kind: 'myth_or_fact', heading: { en: 'Myth or fact' }, text: { en: 'A cap is enough.' }, picture: pic('h0'), choices: [choice('a'), choice('b')], explanation: { en: 'Only a helmet protects.' } },
    { index: 1, kind: 'fit_guide', heading: { en: 'Fit and strap' }, text: { en: 'Two fingers under the strap.' }, picture: pic('h1') },
    { index: 2, kind: 'isi_check', heading: { en: 'Spot the ISI mark' }, text: { en: 'Find the mark.' }, picture: pic('h2'), choices: [choice('a'), choice('b'), choice('c')], explanation: { en: 'The mark is inside.' } },
  ] },
  { lessonId: 'l3', stageId: 's2', name: 'Family story', defaultLanguage: 'en', vehicle: false, rewardLink: 'https://offers.example.test/child-helmet', tips: [
    { index: 0, kind: 'story_scene', heading: { en: 'Scene 1' }, text: { en: 'Ravi and the helmet.' }, picture: pic('f0'), choices: [choice('a'), choice('b')] },
    { index: 1, kind: 'story_scene', heading: { en: 'Scene 2' }, text: { en: 'The ride home.' }, picture: pic('f1'), choices: [choice('a'), choice('b'), choice('c')] },
  ] },
  { lessonId: 'l4', stageId: 's2', name: 'Your vehicle', defaultLanguage: 'en', vehicle: true, tips: [{ index: 0, kind: 'tip' as const, heading: { en: 'Your bike' }, text: { en: 'Know your bike.' }, picture: pic('v0') }] },
];

let programme: InMemoryProgrammeSource;
let settings: InMemoryProgrammeSettings;
let published: InMemoryLessonSource;
let tips: InMemoryTipStateRepository;
let stageRows: InMemoryStageStateRepository;
let models: InMemoryVehicleModelSource;
let log: unknown[];
let reads: string[];
let service: LessonOpenService;

const open = (lessonId: string, extra: Record<string, unknown> = {}) => service.open({ tenantId: 't1', customerId: 'c1', lessonId, language: 'en', ...extra });
const seen = async (lessonId: string, n: number, customer = 'c1', skip?: number) => { for (let i = 0; i < n; i += 1) await tips.upsert('t1', { id: `${customer}-${lessonId}-${i}`, tenant_id: 't1', customer_id: customer, lesson_id: lessonId, tip_index: i, state: i === skip ? 'skipped' : 'seen', updated_at: AT } as never); };
const done = (stageId: string) => stageRows.upsert('t1', { id: 'row-' + stageId, tenant_id: 't1', customer_id: 'c1', stage_id: stageId, state: 'done', done_at: AT, updated_at: AT });
const make = (clips = false, saved?: () => Promise<string | undefined>) => {
  const reader = new LessonContentReader({ source: { async readPublished(i) { reads.push(i.lessonId); return published.readPublished(i); } }, picker: new TipLanguagePicker(), clips, media: { resolve: async (i) => new Map(i.files.map((f) => [f.fileId, f.fileId.startsWith('gone') ? null : { address: `/signed-files/${f.fileId}-a`, expiresAt: AT }])) } });
  const unlock = new StageUnlockPolicy({ source: programme, settings, states: stageRows, runner: { async run(check) { try { const v = await check(); return v === undefined || v === null ? { allowed: false } : { allowed: true, value: v }; } catch { return { allowed: false }; } } }, audit: { recordRefusal: async () => undefined } });
  return new LessonOpenService({
    lessons: new ContentLessonReader({ programme, lessons: published }), locks: unlock, content: reader,
    models: new VehicleModelCatalogue({ source: models, limits: { maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 } }),
    tips, log: { info: (e: unknown) => { log.push(e); } }, ...(saved ? { savedLanguage: saved } : {}),
  });
};

beforeEach(() => {
  programme = new InMemoryProgrammeSource();
  programme.seed('t1', { version: 1, stages: [{ stageId: 's1', name: 'Awareness', order: 1, hidden: false, parts: [part('l1', 1), part('l2', 2)] }, { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [part('l3', 1), part('l4', 2)] }] });
  programme.seed('t2', { version: 1, stages: [{ stageId: 'x1', name: 'Other', order: 1, hidden: false, parts: [part('l9', 1)] }] });
  settings = new InMemoryProgrammeSettings();
  for (const t of ['t1', 't2']) settings.seed(t, { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  published = new InMemoryLessonSource();
  published.seed('t1', lessons);
  published.seed('t2', [{ ...(lessons[0] as PublishedLessonContent), lessonId: 'l9', stageId: 'x1', name: 'Other tenant lesson' }]);
  tips = new InMemoryTipStateRepository();
  stageRows = new InMemoryStageStateRepository();
  models = new InMemoryVehicleModelSource();
  models.seed('t1', [{ modelId: 'm1', name: 'City 100', covered: true, pictureId: 'mp1', points: [{ title: 'Helmet', note: 'Strap it.' }, { title: 'Chain', note: 'Oil it.' }] }, { modelId: 'm3', name: 'Trail 200', covered: false }]);
  log = []; reads = [];
  service = make();
});

describe('TC-CUS03-003-J01 to J08: the lesson with its tips, pictures and clips', () => {
  it('J01 a tip whose picture was made by AI carries the AI flag so the label shows', async () => {
    expect((await open('l1')).tips[0]?.aiGenerated).toBe(true);
  });

  it('J02 a tip whose picture was not made by AI carries no AI flag', async () => {
    expect((await open('l1')).tips.slice(1).every((t) => t.aiGenerated === false)).toBe(true);
  });

  it('J03 every picture has alternative text from the content version', async () => {
    const out = await open('l1');
    expect(out.tips.every((t) => typeof t.pictureAlt === 'string' && t.pictureAlt.length > 0 && t.pictureAddress !== null)).toBe(true);
  });

  it('J04 the tips are those of the tenant\'s own inspection guide, in order, and no other tenant\'s lesson is reachable', async () => {
    const out = await open('l1');
    expect(out.tips.map((t) => t.heading)).toEqual(['Brakes', 'Tyres', 'Lamps and horn', 'Mirrors', 'Chain']);
    expect([out.lessonId, out.stageId, out.name, out.tipCount]).toEqual(['l1', 's1', 'Inspection guide', 5]);
  });

  it('J05 a tip with no Hindi text is shown in the tenant default language and the customer is not blocked', async () => {
    const out = await open('l1', { language: 'hi' });
    expect([out.tips[0]?.text, out.tips[0]?.usedLanguage]).toEqual(['Hindi text', 'hi']);
    expect([out.tips[1]?.text, out.tips[1]?.usedLanguage]).toEqual(['Check the Tyres.', 'en']);
  });

  it('J05 with no language given the customer\'s saved language is used', async () => {
    const out = await make(false, async () => 'hi').open({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' });
    expect(out.tips[0]?.usedLanguage).toBe('hi');
    expect((await service.open({ tenantId: 't1', customerId: 'c1', lessonId: 'l1' })).tips[0]?.usedLanguage).toBe('en');
  });

  it('J06 a clip that is not available gives the text to be read aloud instead', async () => {
    published.seed('t1', [{ ...(lessons[0] as PublishedLessonContent), tips: (lessons[0] as PublishedLessonContent).tips.map((t, i) => (i === 1 ? { ...t, clip: { fileId: 'gone1', checksum: SUM } } : t)) }, ...lessons.slice(1)]);
    const out = await make(true).open({ tenantId: 't1', customerId: 'c1', lessonId: 'l1', language: 'en' });
    expect([out.tips[0]?.clipAddress, out.tips[0]?.readAloud]).toEqual(['/signed-files/c0-a', false]);
    expect([out.tips[1]?.clipAddress, out.tips[1]?.readAloud]).toEqual([null, true]);
  });

  it('J07 in the first version the tips are text and pictures only: no clip address is given even when the lesson carries a clip', async () => {
    const out = await open('l1');
    expect(out.tips.every((t) => t.clipAddress === null && t.readAloud === true)).toBe(true);
  });

  it('J08 every tip has a picture, a heading and a short text, and there is no video', async () => {
    const out = await open('l1');
    expect(out.tips.every((t) => t.pictureAddress !== null && t.heading !== '' && t.text !== '' && t.clipAddress === null)).toBe(true);
  });
});

describe('TC-CUS03-003-J09 to J15: the helmet items and the family story', () => {
  it('J09 the helmet module offers a myth-or-fact item, a fit and strap guide and a spot-the-ISI-mark item, each as text and a picture', async () => {
    const out = await open('l2');
    expect(out.tips.map((t) => t.kind)).toEqual(['myth_or_fact', 'fit_guide', 'isi_check']);
    expect(out.tips.every((t) => t.text !== '' && t.pictureAddress !== null)).toBe(true);
  });

  it('J10 a myth-or-fact item and an ISI item give each choice with its result and a short explanation', async () => {
    const [item, , isi] = (await open('l2')).tips;
    expect(item?.choices).toEqual([{ choiceId: 'a', label: 'Pick a', result: 'Result a' }, { choiceId: 'b', label: 'Pick b', result: 'Result b' }]);
    expect([item?.explanation, isi?.explanation]).toEqual(['Only a helmet protects.', 'The mark is inside.']);
  });

  it('J11 the module is marked complete only when every helmet item is seen', async () => {
    expect((await open('l2')).complete).toBe(false);
    await seen('l2', 3, 'c1', 1);
    expect((await open('l2')).complete).toBe(false);
    await seen('l2', 3);
    expect((await open('l2')).complete).toBe(true);
  });

  it('J12 each family story scene shows a picture and text and two or three choice buttons that each lead to a result text', async () => {
    await done('s1');
    const out = await open('l3');
    expect(out.tips.map((t) => t.choices?.length)).toEqual([2, 3]);
    expect(out.tips.every((t) => t.pictureAddress !== null && t.text !== '' && t.choices?.every((c) => c.result !== ''))).toBe(true);
  });

  it('J13 opening the story keeps nothing about any child or any choice: the stores are not written', async () => {
    await done('s1');
    const before = [stageRows.rows.length, tips.rows.length];
    await open('l3');
    expect([stageRows.rows.length, tips.rows.length]).toEqual(before);
    expect(JSON.stringify(await open('l3'))).not.toMatch(/child name|childname|chosen|picked/i);
  });

  it('J14 the reward link is given when the tenant supplied a child-helmet offer and not when it did not', async () => {
    await done('s1');
    expect((await open('l3')).rewardLink).toBe('https://offers.example.test/child-helmet');
    published.seed('t1', [...lessons.slice(0, 2), { ...(lessons[2] as PublishedLessonContent), rewardLink: undefined }, lessons[3] as PublishedLessonContent]);
    expect((await open('l3')).rewardLink).toBeNull();
  });

  it('J15 the family story is text and pictures inside the Education stage', async () => {
    await done('s1');
    const out = await open('l3');
    expect(out.stageId).toBe('s2');
    expect(out.tips.every((t) => t.clipAddress === null && t.pictureAddress !== null)).toBe(true);
  });
});

describe('the vehicle model of the lesson', () => {
  it('with no model sent a vehicle lesson gives general tips that count', async () => {
    await done('s1');
    expect((await open('l4')).vehicle).toEqual({ general: true, reason: 'none', modelId: null, points: [] });
  });

  it('a covered model gives its picture reference and its points, each with a note', async () => {
    await done('s1');
    expect((await open('l4', { modelId: 'm1' })).vehicle).toEqual({ general: false, modelId: 'm1', name: 'City 100', pictureId: 'mp1', points: [{ id: 'p1', title: 'Helmet', note: 'Strap it.' }, { id: 'p2', title: 'Chain', note: 'Oil it.' }] });
  });

  it('a model that is not covered gives general tips; a model that is not in the list is refused 422 naming the field', async () => {
    await done('s1');
    expect((await open('l4', { modelId: 'm3' })).vehicle).toMatchObject({ general: true, reason: 'not-covered', modelId: null });
    const error = await open('l4', { modelId: 'zz9' }).catch((e: unknown) => e);
    expect([(error as BaseException).status, (error as BaseException).fields[0]?.field]).toEqual([422, 'modelId']);
  });

  it('a lesson that is not a vehicle lesson shows no vehicle part unless a model is sent', async () => {
    expect((await open('l1')).vehicle).toBeNull();
  });
});

describe('the tip states of the customer', () => {
  it('each tip shows the state of this customer: seen, skipped or not started, and no other customer\'s state', async () => {
    await seen('l1', 3, 'c1', 1);
    await seen('l1', 5, 'c2');
    expect((await open('l1')).tips.map((t) => t.state)).toEqual(['seen', 'skipped', 'seen', 'not_started', 'not_started']);
  });

  it('a lesson is complete only when every tip is seen', async () => {
    await seen('l1', 5);
    expect((await open('l1')).complete).toBe(true);
  });
});

describe('TC-CUS03-003-S01, S02 and S04: a locked or foreign lesson is refused', () => {
  it('S01 a lesson of a stage that is not unlocked is refused with LessonLockedException and no tip is read', async () => {
    await expect(open('l3')).rejects.toBeInstanceOf(LessonLockedException);
    expect(reads).toEqual([]);
  });

  it('S01 the refusal is the standard 403 that looks like any other refusal of access', async () => {
    const e = (await open('l3').catch((x: unknown) => x)) as BaseException;
    expect(e.toBody('r')).toEqual({ code: 'ACCESS_DENIED', message: 'You do not have access to this.', requestId: 'r', fields: [] });
  });

  it('S01 a lesson opens once the stage before it is done', async () => {
    await done('s1');
    expect((await open('l3')).lessonId).toBe('l3');
  });

  it('S01 a failing setting lookup refuses and never opens the lesson', async () => {
    settings.failNext(new Error('settings store down'));
    await expect(open('l1')).rejects.toBeInstanceOf(BaseException);
    expect(reads).toEqual([]);
  });

  it('S02 a lesson id of another tenant answers not found and returns no content', async () => {
    const e = (await open('l9').catch((x: unknown) => x)) as BaseException;
    expect(e).toBeInstanceOf(LessonNotFoundException);
    expect([e.status, e.code]).toEqual([404, 'NOT_FOUND']);
    expect(reads).toEqual([]);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/Other tenant|x1/);
  });

  it('S02 an unknown lesson and another tenant\'s lesson give the same body', async () => {
    const a = (await open('l9').catch((x: unknown) => x)) as BaseException;
    const b = (await open('zz').catch((x: unknown) => x)) as BaseException;
    expect(JSON.stringify(a.toBody('r'))).toBe(JSON.stringify(b.toBody('r')));
  });

  it('S04 an Education lesson requested directly while Awareness is not done is refused', async () => {
    for (const id of ['l3', 'l4']) await expect(open(id)).rejects.toBeInstanceOf(LessonLockedException);
    await expect(open('l4', { modelId: 'm1' })).rejects.toBeInstanceOf(LessonLockedException);
  });

  it('S04 a published lesson that is not in the programme of the tenant is not found', async () => {
    published.seed('t1', [...lessons, { ...(lessons[0] as PublishedLessonContent), lessonId: 'l7', stageId: 's1' }]);
    await expect(open('l7')).rejects.toBeInstanceOf(LessonNotFoundException);
  });
});

describe('TC-CUS03-003-S06: no child data and no reaction time in any log', () => {
  it('S06 opening the family story logs the event with the lesson id and counts only: no tip text, choice, name or reward link', async () => {
    await done('s1');
    await open('l3', { language: 'hi' });
    expect(log).toEqual([{ event: 'lesson_opened', lessonId: 'l3', tipCount: 2, language: 'hi' }]);
    expect(JSON.stringify(log)).not.toMatch(/Ravi|Pick|Result|offers|child|reaction/i);
  });

  it('S06 a refusal logs nothing about the lesson and a failed open leaves no log line with content', async () => {
    await open('l3').catch(() => undefined);
    await open('l9').catch(() => undefined);
    expect(log).toEqual([]);
  });

  it('S06 the lesson open refuses a missing tenant, customer or lesson id and a language that is not a language code', async () => {
    await expect(service.open({ tenantId: ' ', customerId: 'c1', lessonId: 'l1', language: 'en' })).rejects.toThrow(/tenant/);
    await expect(service.open({ tenantId: 't1', customerId: '', lessonId: 'l1', language: 'en' })).rejects.toThrow(/customer/);
    await expect(open('../x')).rejects.toThrow(/lesson/);
    await expect(open('l1', { language: 'Hindi' })).rejects.toThrow(/language/);
  });
});
