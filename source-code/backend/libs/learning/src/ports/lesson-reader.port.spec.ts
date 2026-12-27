/**
 * @file    lesson-reader.port.spec.ts
 * @module  Learning
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the lesson door: find answers the lesson of the tenant (its id, its stage and its number of tips) or nothing; anything else from the
 * owner epic is refused at the door, so a doubtful answer never lets a save through.
 */
import { describe, expect, it } from 'vitest';
import { isLessonView } from './lesson-reader.port.js';

const good = { lessonId: 'l1', stageId: 'st1', tipCount: 4 };

describe('isLessonView (the answer of find)', () => {
  it('accepts a lesson with its stage and a number of tips, 1 or more', () => {
    expect(isLessonView(good)).toBe(true);
    expect(isLessonView({ ...good, tipCount: 1 })).toBe(true);
  });
  it('refuses a missing or empty id, a stage that is not text and a tip count that is not a whole number from 1', () => {
    for (const bad of [undefined, null, 'l1', {}, { ...good, lessonId: '' }, { ...good, stageId: 3 }, { ...good, tipCount: 0 }, { ...good, tipCount: 2.5 }, { ...good, tipCount: -1 }]) expect(isLessonView(bad)).toBe(false);
  });
  it('refuses an answer with a field the contract does not name (nothing else of the lesson goes through the door)', () => {
    expect(isLessonView({ ...good, body: 'text of the lesson' })).toBe(false);
  });
});
