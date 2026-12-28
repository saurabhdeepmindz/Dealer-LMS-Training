/**
 * @file    attempt-submitted.exception.spec.ts
 * @module  Assessment
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-12
 * @tc      TC-CUS06-005-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptSubmittedException is the refusal of a second submit of an attempt that is already submitted (AC-SEC-CUS-13-03): a standard failure with status 409 and the code ATTEMPT_SUBMITTED; the body holds a fixed safe message and no personal data, and the reason is kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { AttemptSubmittedException } from './attempt-submitted.exception.js';

describe('AttemptSubmittedException', () => {
  it('is a BaseException with status 409 and the code ATTEMPT_SUBMITTED', () => {
    const e = new AttemptSubmittedException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([409, 'ATTEMPT_SUBMITTED']);
  });

  it('builds the standard body with a fixed message and no field', () => {
    const body = new AttemptSubmittedException().toBody('req-12345678');
    expect(body).toEqual({ code: 'ATTEMPT_SUBMITTED', message: AttemptSubmittedException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(body.message.length).toBeGreaterThan(10);
  });

  it('keeps the reason for the log only and the body never carries it', () => {
    const e = new AttemptSubmittedException('customer c-77 attempt a-12 tenant t-9');
    expect(e.cause).toBe('customer c-77 attempt a-12 tenant t-9');
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/c-77|a-12|t-9/);
  });

  it('has a message with no digit, name or code value', () => {
    expect(AttemptSubmittedException.MESSAGE).not.toMatch(/[0-9]/);
  });
});
