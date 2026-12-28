/**
 * @file    question-picker.service.spec.ts
 * @module  Assessment
 * @story   US-CUS06-002
 * @subtask ST-CUS06-002-BE-03
 * @tc      TC-CUS06-002-S03 (picks only drawable questions; the pick carries references, never an answer key)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: QuestionPicker chooses the questions of an attempt. It shuffles with the platform's secure random, takes questions the customer has not seen first, never takes a question twice, and refuses with NotEnoughQuestionsException when the bank cannot fill the number set.
 */
import { describe, expect, it } from 'vitest';
import { NotEnoughQuestionsException } from '../errors/not-enough-questions.exception.js';
import type { DrawableQuestion } from '../ports/question-reader.port.js';
import { QuestionPicker } from './question-picker.service.js';

/** A random source that counts up, so a shuffle is repeatable in a test. */
const counting = () => {
  let n = 0;
  return { bytes: (len: number): Buffer => Buffer.from(Array.from({ length: len }, () => (n++ * 37 + 11) % 256)) };
};

const pool = (n: number): DrawableQuestion[] => Array.from({ length: n }, (_, i) => ({ questionId: `q-${i + 1}`, version: 1, lessonId: `l-${(i % 3) + 1}` }));
const ids = (list: readonly DrawableQuestion[]): string[] => list.map((q) => q.questionId);

describe('QuestionPicker.pick', () => {
  it('takes exactly the number set from the candidates, none twice', () => {
    const picked = new QuestionPicker(counting()).pick(pool(30), [], 10);
    expect(picked).toHaveLength(10);
    expect(new Set(ids(picked)).size).toBe(10);
  });

  it('takes the unseen questions first and fills from the seen ones only when it must', () => {
    const picker = new QuestionPicker(counting());
    const seen = ['q-1', 'q-2', 'q-3', 'q-4'];
    const few = picker.pick(pool(10), seen, 6);
    expect(ids(few).filter((id) => seen.includes(id))).toEqual([]);
    const more = picker.pick(pool(10), seen, 8);
    expect(ids(more).filter((id) => seen.includes(id))).toHaveLength(2);
    expect(ids(more).slice(0, 6).filter((id) => seen.includes(id))).toEqual([]);
  });

  it('counts a question once even when the bank lists two versions of it', () => {
    const twice = [...pool(3), { questionId: 'q-1', version: 2, lessonId: 'l-1' }];
    expect(ids(new QuestionPicker(counting()).pick(twice, [], 3)).sort()).toEqual(['q-1', 'q-2', 'q-3']);
  });

  it('shuffles: the order changes with the random bytes', () => {
    const a = ids(new QuestionPicker({ bytes: (n) => Buffer.alloc(n, 1) }).pick(pool(12), [], 12));
    const b = ids(new QuestionPicker({ bytes: (n) => Buffer.alloc(n, 200) }).pick(pool(12), [], 12));
    expect(a).not.toEqual(b);
    expect([...a].sort()).toEqual([...b].sort());
  });

  it('refuses with NotEnoughQuestionsException when the candidates are fewer than the number set', () => {
    expect(() => new QuestionPicker(counting()).pick(pool(4), [], 5)).toThrow(NotEnoughQuestionsException);
  });

  it('refuses a number that is not a whole number of 1 or more', () => {
    const picker = new QuestionPicker(counting());
    expect(() => picker.pick(pool(4), [], 0)).toThrow(RangeError);
    expect(() => picker.pick(pool(4), [], 2.5)).toThrow(RangeError);
  });

  it('gives references only: the same fields the bank gave, and does not change the list it was given', () => {
    const input = pool(5);
    const copy = JSON.parse(JSON.stringify(input));
    const picked = new QuestionPicker(counting()).pick(input, [], 3);
    expect(input).toEqual(copy);
    for (const p of picked) expect(Object.keys(p).sort()).toEqual(['lessonId', 'questionId', 'version']);
  });
});
