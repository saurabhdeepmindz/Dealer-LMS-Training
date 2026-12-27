/**
 * @file    stage-not-complete.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-006
 * @subtask ST-CUS03-006-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: StageNotCompleteException is the refusal of a completion read for a stage the customer has not finished: a standard failure with status 409 and its own fixed code and message; it names no stage, no count and no customer, and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { StageNotCompleteException } from './stage-not-complete.exception.js';

describe('StageNotCompleteException', () => {
  it('is a BaseException with status 409 and the code STAGE_NOT_COMPLETE', () => {
    const e = new StageNotCompleteException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([409, 'STAGE_NOT_COMPLETE']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    expect(new StageNotCompleteException().toBody('req-12345678')).toEqual({ code: 'STAGE_NOT_COMPLETE', message: 'This stage is not complete yet.', requestId: 'req-12345678', fields: [] });
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new StageNotCompleteException('2 of 5 tips seen in stage s1 for customer c1');
    expect(e.cause).toBe('2 of 5 tips seen in stage s1 for customer c1');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/s1|c1|2 of 5/);
  });
});
