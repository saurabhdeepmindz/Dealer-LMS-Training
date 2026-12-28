/**
 * @file    lesson-title-reader.port.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-09
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonTitleReaderPort gives the title of each lesson in the customer's language. The checks fix the answer shape (lesson id and title only) and the door check.
 */
import { describe, expect, it } from 'vitest';
import { LESSON_TITLE_METHODS, isLessonTitle, isLessonTitleReaderPort } from './lesson-title-reader.port.js';

describe('LessonTitleReaderPort shapes', () => {
  it('names the one method of the door', () => {
    expect([...LESSON_TITLE_METHODS]).toEqual(['titles']);
  });

  it('accepts a lesson id with a title and nothing else of value', () => {
    expect(isLessonTitle({ lessonId: 'l-1', title: 'Brakes' })).toBe(true);
    expect(isLessonTitle({ lessonId: 'l-1', title: '' })).toBe(false);
    expect(isLessonTitle({ title: 'Brakes' })).toBe(false);
  });

  it('knows an object that has the method', () => {
    expect(isLessonTitleReaderPort({ titles: async () => [] })).toBe(true);
    expect(isLessonTitleReaderPort(null)).toBe(false);
  });
});
