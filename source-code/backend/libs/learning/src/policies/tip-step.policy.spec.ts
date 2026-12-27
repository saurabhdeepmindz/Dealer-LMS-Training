/**
 * @file    tip-step.policy.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-03
 * @tc      TC-CUS03-004-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: TipStepPolicy refuses a progress step whose state is not seen, skipped or done, or whose tip number is not a whole number inside the lesson, with the standard 422 body that names the field (and never repeats the value sent); a good step passes.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { TipStepPolicy } from './tip-step.policy.js';

const policy = new TipStepPolicy();
const LESSON = { tipCount: 5 };
const refusal = (step: unknown): BaseException => {
  try {
    policy.assertStep(step as never, LESSON);
  } catch (e) {
    return e as BaseException;
  }
  throw new Error('expected a refusal');
};

describe('TC-CUS03-004-S01 a wrong state or a tip number outside the lesson is refused naming the field', () => {
  it('S01 passes each of the three states and each tip number from 0 to the last tip of the lesson', () => {
    for (const state of ['seen', 'skipped', 'done']) for (const tipIndex of [0, 2, 4]) expect(() => policy.assertStep({ state, tipIndex }, LESSON)).not.toThrow();
  });

  it('S01 a state outside seen, skipped and done is 422 and names the field state', () => {
    for (const state of ['finished', '', 'SEEN', 'seen ', 'not_started', null, 5, undefined, { x: 1 }]) {
      const e = refusal({ state, tipIndex: 0 });
      expect([e.status, e.code, e.fields.map((f) => f.field)]).toEqual([422, 'VALIDATION_FAILED', ['state']]);
    }
  });

  it('S01 a tip number outside the lesson or not a whole number is 422 and names the field tipIndex', () => {
    for (const tipIndex of [5, 6, 99, -1, 1.5, '2', null, undefined, Number.NaN, Number.POSITIVE_INFINITY]) {
      const e = refusal({ state: 'seen', tipIndex });
      expect([e.status, e.fields.map((f) => f.field)]).toEqual([422, ['tipIndex']]);
    }
  });

  it('S01 a step with both wrong names both fields', () => {
    expect(refusal({ state: 'x', tipIndex: 50 }).fields.map((f) => f.field)).toEqual(['state', 'tipIndex']);
  });

  it('S01 the refusal never repeats the value that was sent (no markup, no number of the lesson)', () => {
    const e = refusal({ state: '<script>alert(1)</script>', tipIndex: 12345 });
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/script|alert|12345/);
  });

  it('S01 a step that is not an object, or a lesson with no tips, is refused', () => {
    expect(() => policy.assertStep(null as never, LESSON)).toThrow(BaseException);
    expect(() => policy.assertStep({ state: 'seen', tipIndex: 0 }, { tipCount: 0 })).toThrow(BaseException);
  });
});
