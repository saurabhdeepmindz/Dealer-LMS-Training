/**
 * @file    lesson-source.port.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: PublishedLessonSourcePort is the named door to the published lessons of the tenant (content epic); isPublishedLessonContent accepts the answer the owner epic will give, including the content rules of the lesson (alternative text of every picture, the helmet items, the family story scenes), and refuses anything else, so the reader can fail closed on a bad answer.
 */
import { describe, expect, it } from 'vitest';
import { isPublishedLessonContent } from './lesson-source.port.js';

const pic = { fileId: 'f1', checksum: 'a'.repeat(64), alt: { en: 'A helmet' }, aiGenerated: false };
const tip = (over: Record<string, unknown> = {}) => ({ index: 0, kind: 'tip', heading: { en: 'Brakes' }, text: { en: 'Check the brakes.' }, picture: pic, ...over });
const lesson = (over: Record<string, unknown> = {}) => ({ lessonId: 'l1', stageId: 's1', name: 'Safety tips', defaultLanguage: 'en', vehicle: false, tips: [tip()], ...over });
const choice = (id: string) => ({ choiceId: id, label: { en: 'Choice ' + id }, result: { en: 'Result ' + id } });

describe('isPublishedLessonContent: the shape', () => {
  it('accepts a lesson with a plain tip, a picture with alternative text and the AI flag', () => {
    expect(isPublishedLessonContent(lesson())).toBe(true);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ picture: { ...pic, aiGenerated: true } }), tip({ index: 1, picture: undefined, clip: { fileId: 'c1', checksum: 'b'.repeat(64) } })] }))).toBe(true);
  });

  it('refuses a value that is not an object, a missing field, an extra field and a tip number out of order', () => {
    for (const bad of [null, 'x', [], {}, lesson({ name: '' }), lesson({ stageId: undefined }), lesson({ owner: 'c1' }), lesson({ tips: [] }), lesson({ tips: [tip({ index: 1 })] }), lesson({ tips: [tip(), tip()] }), lesson({ vehicle: 'yes' })]) {
      expect(isPublishedLessonContent(bad)).toBe(false);
    }
  });

  it('refuses a tip without text in the default language and a tip with an extra field', () => {
    expect(isPublishedLessonContent(lesson({ tips: [tip({ text: { hi: 'Hindi only' } })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ heading: { en: ' ' } })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ mobile: '9999999999' })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ text: { 'english!': 'x', en: 'ok' } })] }))).toBe(false);
  });

  it('refuses a picture without alternative text, with a bad checksum or with an extra field', () => {
    for (const bad of [{ ...pic, alt: {} }, { ...pic, alt: { en: ' ' } }, { ...pic, checksum: 'abc' }, { ...pic, aiGenerated: 'no' }, { ...pic, url: 'x' }, { ...pic, fileId: '' }]) {
      expect(isPublishedLessonContent(lesson({ tips: [tip({ picture: bad })] }))).toBe(false);
    }
  });

  it('accepts a reward link that is a plain https address and refuses any other', () => {
    expect(isPublishedLessonContent(lesson({ rewardLink: 'https://offers.example.test/child-helmet' }))).toBe(true);
    for (const bad of ['http://offers.example.test/x', 'https://user@offers.example.test/x', 'javascript:alert(1)', 'https://a b', '']) {
      expect(isPublishedLessonContent(lesson({ rewardLink: bad }))).toBe(false);
    }
  });
});

describe('isPublishedLessonContent: the content rules', () => {
  it('a helmet item (myth or fact, ISI mark) has a picture, two or three choices and an explanation', () => {
    const item = (kind: string, over: Record<string, unknown> = {}) => tip({ kind, choices: [choice('a'), choice('b')], explanation: { en: 'Because.' }, ...over });
    expect(isPublishedLessonContent(lesson({ tips: [item('myth_or_fact'), item('isi_check', { index: 1 })] }))).toBe(true);
    expect(isPublishedLessonContent(lesson({ tips: [item('myth_or_fact', { explanation: undefined })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [item('isi_check', { picture: undefined })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [item('myth_or_fact', { choices: [choice('a')] })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [item('myth_or_fact', { choices: [choice('a'), choice('b'), choice('c'), choice('d')] })] }))).toBe(false);
  });

  it('a fit and strap guide has text and a picture', () => {
    expect(isPublishedLessonContent(lesson({ tips: [tip({ kind: 'fit_guide' })] }))).toBe(true);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ kind: 'fit_guide', picture: undefined })] }))).toBe(false);
  });

  it('a family story scene has a picture, text and two or three choices that each lead to a result text', () => {
    const scene = (over: Record<string, unknown> = {}) => tip({ kind: 'story_scene', choices: [choice('a'), choice('b'), choice('c')], ...over });
    expect(isPublishedLessonContent(lesson({ tips: [scene()] }))).toBe(true);
    expect(isPublishedLessonContent(lesson({ tips: [scene({ picture: undefined })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [scene({ choices: [choice('a')] })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [scene({ choices: [choice('a'), { choiceId: 'b', label: { en: 'B' } }] })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [scene({ choices: [choice('a'), choice('a')] })] }))).toBe(false);
  });

  it('a plain tip carries no choices and no explanation', () => {
    expect(isPublishedLessonContent(lesson({ tips: [tip({ choices: [choice('a'), choice('b')] })] }))).toBe(false);
    expect(isPublishedLessonContent(lesson({ tips: [tip({ explanation: { en: 'x' } })] }))).toBe(false);
  });
});
