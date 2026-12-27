/**
 * @file    lesson.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-04
 * @tc      TC-CUS03-003-S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the lesson answer carries the lesson, its tips (with signed picture and clip addresses and tip state) and the vehicle part and nothing else, so no tenant, customer, file id or checksum leaves even if the input held one; the log line holds the lesson id, tip count and language only; an input that is not shaped as the contract says is refused.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '@libs/common';
import { LessonTransformer } from './lesson.transformer.js';

const tip = { index: 0, kind: 'tip', heading: 'Brakes', text: 'Check the brakes.', usedLanguage: 'en', pictureAddress: '/signed-files/p0-a', pictureAlt: 'Picture', aiGenerated: false, clipAddress: null, readAloud: true, state: 'seen' };
const lesson = { lessonId: 'l1', stageId: 's1', name: 'Inspection guide', tipCount: 1, language: 'en', complete: false, rewardLink: null, tips: [tip], vehicle: { general: false, modelId: 'm1', name: 'City 100', points: [{ id: 'p1', title: 'Helmet', note: 'Strap it.' }] } };

describe('TC-CUS03-003-S02 only the lesson is returned or logged', () => {
  it('S02 answers {data} with exactly the fields of the contract', () => {
    const out = new LessonTransformer().toResponse(lesson as never);
    expect(out).toEqual({ data: lesson });
    expect(Object.keys(out.data).sort()).toEqual(['complete', 'language', 'lessonId', 'name', 'rewardLink', 'stageId', 'tipCount', 'tips', 'vehicle']);
  });

  it('S02 leaves out every field not in the contract, at the top, in each tip and in the vehicle part', () => {
    const dirty = { ...lesson, tenantId: 't1', customerId: 'c1', tips: [{ ...tip, pictureFileId: 'f9', checksum: 'abc', mobileNumber: '9000000000' }], vehicle: { ...lesson.vehicle, ownerName: 'A B', points: [{ id: 'p1', title: 'Helmet', note: 'n', secretKey: 'k' }] } };
    const text = JSON.stringify(new LessonTransformer().toResponse(dirty as never));
    for (const word of ['tenantId', 'customerId', 'pictureFileId', 'checksum', 'mobileNumber', '9000000000', 'ownerName', 'secretKey']) expect(text).not.toContain(word);
  });

  it('S02 keeps choices and explanation of a scene and gives a lesson with no vehicle part', () => {
    const scene = { ...tip, kind: 'story_scene', choices: [{ choiceId: 'a', label: 'A', result: 'R', correct: true }], explanation: 'Because.' };
    const out = new LessonTransformer().toResponse({ ...lesson, tips: [scene], vehicle: null } as never);
    expect(out.data.tips[0]?.choices).toEqual([{ choiceId: 'a', label: 'A', result: 'R' }]);
    expect(out.data.tips[0]?.explanation).toBe('Because.');
    expect(out.data.vehicle).toBeNull();
  });

  it('S02 refuses an input that is not shaped as the contract says', () => {
    const t = new LessonTransformer();
    expect(() => t.toResponse({ ...lesson, tips: 'x' } as never)).toThrow(/contract/);
    expect(() => t.toResponse({ ...lesson, name: 5 } as never)).toThrow(/contract/);
    expect(() => t.toResponse(null as never)).toThrow();
  });

  it('S02 the log line holds the event, lesson id, tip count and language only', () => {
    const line = new LessonTransformer(undefined, new LogMasker()).toLog(lesson as never);
    expect(line).toEqual({ event: 'lesson_opened', lessonId: 'l1', tipCount: 1, language: 'en' });
    expect(JSON.stringify(line)).not.toMatch(/Brakes|Inspection|signed-files/);
  });

  it('S02 a lesson id that looks like a secret pair is masked in the log line', () => {
    const line = new LessonTransformer(undefined, new LogMasker()).toLog({ ...lesson, lessonId: 'password=abc123' } as never);
    expect(JSON.stringify(line)).not.toContain('abc123');
  });
});
