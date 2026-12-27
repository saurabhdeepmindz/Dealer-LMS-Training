/**
 * @file    assessment-result.port.spec.ts
 * @module  Learning
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AssessmentResultPort is the named door to the quiz result of a customer (assessment epic); isAssessmentResult accepts the answer the owner epic will give (a score, the pass mark, whether it is passed and how many tries) and refuses anything else, so the summary can fail closed on a bad answer.
 */
import { describe, expect, it } from 'vitest';
import { isAssessmentResult } from './assessment-result.port.js';

const ok = { score: 8, passMark: 7, passed: true, attempts: 1 };

describe('isAssessmentResult', () => {
  it('accepts a passed and a not passed result', () => {
    expect(isAssessmentResult(ok)).toBe(true);
    expect(isAssessmentResult({ score: 5, passMark: 7, passed: false, attempts: 3 })).toBe(true);
  });

  it('refuses a missing field, a wrong type, a negative or fractional number and an extra field', () => {
    for (const bad of [null, 'x', [], {}, { ...ok, score: '8' }, { ...ok, score: -1 }, { ...ok, score: 7.5 }, { ...ok, passMark: 0 }, { ...ok, attempts: 0 }, { ...ok, passed: 'yes' }, { ...ok, name: 'Asha' }, { score: 8, passMark: 7, attempts: 1 }]) {
      expect(isAssessmentResult(bad)).toBe(false);
    }
  });

  it('refuses a result whose passed flag does not match the score and the pass mark', () => {
    expect(isAssessmentResult({ ...ok, score: 6, passed: true })).toBe(false);
    expect(isAssessmentResult({ ...ok, score: 7, passed: false })).toBe(false);
  });
});
