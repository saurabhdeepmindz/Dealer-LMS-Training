/**
 * @file    illegal-transition.exception.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-06
 * @tc      TC-PLT01-005-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refused status change is the standard 409 with one fixed text; it does not name the statuses or the item.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { IllegalTransitionException } from './illegal-transition.exception.js';

describe('IllegalTransitionException', () => {
  it('is a BaseException with status 409 and code ILLEGAL_TRANSITION', () => {
    const e = new IllegalTransitionException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(409);
    expect(e.code).toBe('ILLEGAL_TRANSITION');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new IllegalTransitionException().toBody('req-12345678')).toEqual({
      code: 'ILLEGAL_TRANSITION',
      message: IllegalTransitionException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('keeps from, to and the table for the log only; the body never carries them', () => {
    const e = new IllegalTransitionException({ table: 'enrolment', from: 'completed', to: 'draft' });
    expect(e.detail).toEqual({ table: 'enrolment', from: 'completed', to: 'draft' });
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/completed|draft|enrolment/);
  });
});
