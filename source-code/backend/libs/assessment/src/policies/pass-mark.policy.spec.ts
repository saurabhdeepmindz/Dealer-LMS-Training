/**
 * @file    pass-mark.policy.spec.ts
 * @module  Assessment
 * @story   US-CUS06-007
 * @subtask ST-CUS06-007-BE-14
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: PassMarkPolicy decides passed or not passed from the number correct, the number of questions and the pass mark copied into the attempt at the start (a skipped question is not in the number correct, so it counts as wrong), and gives the percent as a whole number worked out on the server.
 */
import { describe, expect, it } from 'vitest';
import { PassMarkPolicy } from './pass-mark.policy.js';

const policy = new PassMarkPolicy();

describe('PassMarkPolicy.isPassed', () => {
  it('passes at the pass mark (7 of 10 at 70 percent), one above it and with every answer right', () => {
    expect(policy.isPassed(7, 10, 70)).toBe(true);
    expect(policy.isPassed(8, 10, 70)).toBe(true);
    expect(policy.isPassed(10, 10, 70)).toBe(true);
  });

  it('does not pass one below the pass mark (6 of 10 at 70 percent) and with no answer right', () => {
    expect(policy.isPassed(6, 10, 70)).toBe(false);
    expect(policy.isPassed(0, 10, 70)).toBe(false);
  });

  it('decides on the exact figure, not on the rounded one: 139 of 200 is 69.5 percent and does not pass 70', () => {
    expect(policy.percentOf(139, 200)).toBe(70);
    expect(policy.isPassed(139, 200, 70)).toBe(false);
    expect(policy.isPassed(140, 200, 70)).toBe(true);
  });

  it('works for another number of questions and another pass mark', () => {
    expect(policy.isPassed(12, 15, 80)).toBe(true);
    expect(policy.isPassed(11, 15, 80)).toBe(false);
    expect(policy.isPassed(1, 1, 100)).toBe(true);
    expect(policy.isPassed(0, 1, 1)).toBe(false);
  });

  it('refuses counts and marks that cannot be real', () => {
    for (const args of [[-1, 10, 70], [11, 10, 70], [7, 0, 70], [7.5, 10, 70], [7, 10, 0], [7, 10, 101], [7, 10, 7.5], ['7', 10, 70]]) {
      expect(() => policy.isPassed(...(args as [number, number, number])), JSON.stringify(args)).toThrow(RangeError);
    }
  });
});

describe('PassMarkPolicy.percentOf', () => {
  it('gives the correct count times 100 over the question count, rounded to a whole number', () => {
    expect(policy.percentOf(7, 10)).toBe(70);
    expect(policy.percentOf(0, 10)).toBe(0);
    expect(policy.percentOf(10, 10)).toBe(100);
    expect(policy.percentOf(1, 3)).toBe(33);
    expect(policy.percentOf(2, 3)).toBe(67);
  });

  it('is worked out from the counts only and refuses counts that cannot be real', () => {
    for (const args of [[-1, 10], [11, 10], [3, 0], [1.5, 10], [NaN, 10]]) expect(() => policy.percentOf(...(args as [number, number])), JSON.stringify(args)).toThrow(RangeError);
  });
});
