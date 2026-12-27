/**
 * @file    lesson-content-reader.service.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-06
 * @tc      TC-CUS03-003-S05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonContentReader reads a published lesson of the tenant and gives its tips in the customer's language (with the tenant default as the fallback), each picture with a signed address, its alternative text and the 'AI-generated picture' flag, each clip as an address or as text to be read aloud, the helmet items and family story scenes with their choices, and the reward link only when the tenant has one. It adds no field that is not part of the lesson: no checksum, no file id and no personal data leave it (TC-CUS03-003-S05).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import { InMemoryLessonSource } from '../ports/lesson-source.fakes.js';
import type { PublishedLessonContent } from '../ports/lesson-source.port.js';
import { LessonContentReader } from './lesson-content-reader.service.js';
import { TipLanguagePicker } from './tip-language-picker.service.js';

const sum = 'a'.repeat(64);
const pic = (id: string, ai = false, alt: Record<string, string> = { en: 'A rider with a helmet' }) => ({ fileId: id, checksum: sum, alt, aiGenerated: ai });
const choice = (id: string) => ({ choiceId: id, label: { en: 'Pick ' + id, hi: 'Chuno ' + id }, result: { en: 'Result ' + id } });
const lesson = (over: Partial<PublishedLessonContent> = {}): PublishedLessonContent => ({
  lessonId: 'l1', stageId: 's1', name: 'Safety tips', defaultLanguage: 'en', vehicle: false,
  tips: [
    { index: 0, kind: 'tip', heading: { en: 'Brakes', hi: 'Brake' }, text: { en: 'Check the brakes.', hi: 'Brake jaanchein.' }, picture: pic('p0', true), clip: { fileId: 'c0', checksum: sum } },
    { index: 1, kind: 'tip', heading: { en: 'Tyres' }, text: { en: 'Check the tyres.' }, picture: pic('p1') },
  ],
  ...over,
});

let source: InMemoryLessonSource;
let unavailable: Set<string>;
let reader: LessonContentReader;
const make = (clips = false) => new LessonContentReader({
  source, picker: new TipLanguagePicker(), clips,
  media: { resolve: async (i) => new Map(i.files.map((f) => [f.fileId, unavailable.has(f.fileId) ? null : { address: `/signed-files/${f.fileId}-a`, expiresAt: '2026-12-28T10:05:00.000Z' }])) },
});

beforeEach(() => {
  source = new InMemoryLessonSource();
  source.seed('t1', [lesson()]);
  unavailable = new Set();
  reader = make();
});

describe('LessonContentReader.readForLanguage', () => {
  it('gives the lesson of the tenant with its tips in order and the tip count', async () => {
    const out = await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' });
    expect([out?.lessonId, out?.stageId, out?.name, out?.tipCount]).toEqual(['l1', 's1', 'Safety tips', 2]);
    expect(out?.tips.map((t) => t.index)).toEqual([0, 1]);
  });

  it('gives nothing for a lesson that is not published, an unknown lesson and a lesson of another tenant', async () => {
    source.seed('t2', [lesson({ lessonId: 'l9' })]);
    for (const [tenantId, lessonId] of [['t1', 'zz'], ['t1', 'l9'], ['t3', 'l1']]) expect(await reader.readForLanguage({ tenantId, lessonId, language: 'en' })).toBeUndefined();
  });

  it('shows the picture with a signed address, its alternative text and the AI flag; no AI flag for a picture that is not AI-made', async () => {
    const [a, b] = (await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.tips ?? [];
    expect([a?.pictureAddress, a?.pictureAlt, a?.aiGenerated]).toEqual(['/signed-files/p0-a', 'A rider with a helmet', true]);
    expect([b?.pictureAddress, b?.aiGenerated]).toEqual(['/signed-files/p1-a', false]);
  });

  it('gives the alternative text in the customer language and falls back to the default language', async () => {
    source.seed('t1', [lesson({ tips: [{ index: 0, kind: 'tip', heading: { en: 'H' }, text: { en: 'T' }, picture: pic('p0', false, { en: 'English alt', hi: 'Hindi alt' }) }] })]);
    expect((await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'hi' }))?.tips[0]?.pictureAlt).toBe('Hindi alt');
    source.seed('t1', [lesson({ tips: [{ index: 0, kind: 'tip', heading: { en: 'H' }, text: { en: 'T' }, picture: pic('p0') }] })]);
    expect((await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'hi' }))?.tips[0]?.pictureAlt).toBe('A rider with a helmet');
  });

  it('shows a tip in the customer language and a tip with no text in it in the tenant default language, saying which it used', async () => {
    const [a, b] = (await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'hi' }))?.tips ?? [];
    expect([a?.heading, a?.text, a?.usedLanguage]).toEqual(['Brake', 'Brake jaanchein.', 'hi']);
    expect([b?.heading, b?.text, b?.usedLanguage]).toEqual(['Tyres', 'Check the tyres.', 'en']);
  });

  it('in the first version (clips off) gives no clip address and the text to be read aloud, even when the lesson carries a clip', async () => {
    const a = (await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.tips[0];
    expect([a?.clipAddress, a?.readAloud]).toEqual([null, true]);
  });

  it('with clips on, gives the clip address, and the text to be read aloud for a tip with no clip or a clip that is not available', async () => {
    const on = make(true);
    unavailable.add('c0');
    const [a, b] = (await on.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.tips ?? [];
    expect([a?.clipAddress, a?.readAloud, b?.clipAddress, b?.readAloud]).toEqual([null, true, null, true]);
    unavailable.clear();
    expect((await on.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.tips[0]).toMatchObject({ clipAddress: '/signed-files/c0-a', readAloud: false });
  });

  it('gives no picture address for a picture that is not available but keeps its alternative text', async () => {
    unavailable.add('p0');
    const a = (await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.tips[0];
    expect([a?.pictureAddress, a?.pictureAlt]).toEqual([null, 'A rider with a helmet']);
  });

  it('gives a helmet item with its choices, results and explanation, and a family story scene with its choices and results', async () => {
    source.seed('t1', [lesson({ tips: [
      { index: 0, kind: 'myth_or_fact', heading: { en: 'Myth?' }, text: { en: 'A cap is enough.' }, picture: pic('p0'), choices: [choice('a'), choice('b')], explanation: { en: 'Only a helmet protects.' } },
      { index: 1, kind: 'story_scene', heading: { en: 'Scene' }, text: { en: 'Ravi gets ready.' }, picture: pic('p1'), choices: [choice('a'), choice('b'), choice('c')] },
    ] })]);
    const [item, scene] = (await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'hi' }))?.tips ?? [];
    expect(item?.explanation).toBe('Only a helmet protects.');
    expect(item?.choices).toEqual([{ choiceId: 'a', label: 'Chuno a', result: 'Result a' }, { choiceId: 'b', label: 'Chuno b', result: 'Result b' }]);
    expect(scene?.choices).toHaveLength(3);
    expect(scene?.explanation).toBeUndefined();
  });

  it('gives the reward link only for a lesson with a family story and only when the tenant supplied one', async () => {
    const scene = { index: 0, kind: 'story_scene', heading: { en: 'S' }, text: { en: 'T' }, picture: pic('p0'), choices: [choice('a'), choice('b')] } as const;
    source.seed('t1', [lesson({ tips: [scene], rewardLink: 'https://offers.example.test/child-helmet' })]);
    expect((await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.rewardLink).toBe('https://offers.example.test/child-helmet');
    source.seed('t1', [lesson({ tips: [scene] })]);
    expect((await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.rewardLink).toBeNull();
    source.seed('t1', [lesson({ rewardLink: 'https://offers.example.test/child-helmet' })]);
    expect((await reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' }))?.rewardLink).toBeNull();
  });

  it('fails closed on a lesson that is not as the contract says and on a lesson that is another one than asked for', async () => {
    source.answerNext({ found: { lessonId: 'l1', ownerMobile: '9999999999' } as never });
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' })).rejects.toThrow(/contract/);
    source.answerNext({ found: lesson({ lessonId: 'other' }) });
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' })).rejects.toThrow(/contract/);
  });

  it('refuses a missing tenant, a bad lesson id and a bad language, and passes a source failure on', async () => {
    await expect(reader.readForLanguage({ tenantId: ' ', lessonId: 'l1', language: 'en' })).rejects.toThrow(/tenant/);
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: '../x', language: 'en' })).rejects.toThrow(/lesson/);
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'Hindi' })).rejects.toThrow(/language/);
    source.failNext(new Error('store down'));
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' })).rejects.toThrow('store down');
  });
});

describe('TC-CUS03-003-S05: no new personal data field', () => {
  it('S05 the answer holds only the fields of the lesson: no checksum, no file id, no customer, no number and no name', async () => {
    source.seed('t1', [lesson({ tips: [{ index: 0, kind: 'story_scene', heading: { en: 'S' }, text: { en: 'T' }, picture: pic('p0', true), clip: { fileId: 'c0', checksum: sum }, choices: [choice('a'), choice('b')] }], rewardLink: 'https://offers.example.test/x' })]);
    const out = await make(true).readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' });
    expect(Object.keys(out ?? {}).sort()).toEqual(['lessonId', 'name', 'rewardLink', 'stageId', 'tipCount', 'tips', 'vehicle'].sort());
    const tipKeys = Object.keys(out?.tips[0] ?? {}).sort();
    expect(tipKeys).toEqual(['aiGenerated', 'choices', 'clipAddress', 'heading', 'index', 'kind', 'pictureAddress', 'pictureAlt', 'readAloud', 'text', 'usedLanguage']);
    const text = JSON.stringify(out);
    expect(text).not.toMatch(/checksum|fileId|customer|mobile|tenant|a{64}/i);
  });

  it('S05 a source answer with a personal field is refused, so such a field cannot pass through the reader', async () => {
    source.answerNext({ found: { ...lesson(), customerName: 'Asha' } as never });
    await expect(reader.readForLanguage({ tenantId: 't1', lessonId: 'l1', language: 'en' })).rejects.toThrow(/contract/);
  });
});
