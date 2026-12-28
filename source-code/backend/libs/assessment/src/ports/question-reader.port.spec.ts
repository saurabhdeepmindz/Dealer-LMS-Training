/**
 * @file    question-reader.port.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-06
 * @tc      supporting contract test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuestionReaderPort is the door to the question bank. The checks here fix the shape of what crosses it (a question reference, a drawable question, a question as shown, a key); only the key carries the right option, and the shown question never does.
 */
import { describe, expect, it } from 'vitest';
import { QUESTION_READER_METHODS, isDrawableQuestion, isQuestionKey, isQuestionRef, isQuestionView, isQuestionReaderPort } from './question-reader.port.js';

const ref = { questionId: 'q-1', version: 2 };

describe('QuestionReaderPort shapes', () => {
  it('names the four methods of the door', () => {
    expect([...QUESTION_READER_METHODS]).toEqual(['count', 'drawable', 'byVersions', 'keysFor']);
  });

  it('accepts a question reference with a whole version of 1 or more', () => {
    expect(isQuestionRef(ref)).toBe(true);
    expect(isQuestionRef({ questionId: 'q-1', version: 0 })).toBe(false);
    expect(isQuestionRef({ questionId: '', version: 1 })).toBe(false);
    expect(isQuestionRef({ questionId: 'q-1', version: 1.5 })).toBe(false);
    expect(isQuestionRef(null)).toBe(false);
  });

  it('accepts a drawable question with a lesson and refuses one without', () => {
    expect(isDrawableQuestion({ ...ref, lessonId: 'l-1' })).toBe(true);
    expect(isDrawableQuestion({ ...ref })).toBe(false);
  });

  it('accepts a question as shown with three options and no right option', () => {
    const view = { ...ref, lessonId: 'l-1', text: 'Which one?', options: ['a', 'b', 'c'], pictureId: null };
    expect(isQuestionView(view)).toBe(true);
    expect(isQuestionView({ ...view, options: ['a', 'b'] })).toBe(false);
    expect(isQuestionView({ ...view, rightOption: 2 })).toBe(false);
  });

  it('accepts a key only with a right option of 1, 2 or 3', () => {
    expect(isQuestionKey({ ...ref, rightOption: 3 })).toBe(true);
    expect(isQuestionKey({ ...ref, rightOption: 4 })).toBe(false);
    expect(isQuestionKey({ ...ref })).toBe(false);
  });

  it('knows an object that has all four methods', () => {
    const ok = { count: async () => 0, drawable: async () => [], byVersions: async () => [], keysFor: async () => [] };
    expect(isQuestionReaderPort(ok)).toBe(true);
    expect(isQuestionReaderPort({ count: async () => 0 })).toBe(false);
  });
});
