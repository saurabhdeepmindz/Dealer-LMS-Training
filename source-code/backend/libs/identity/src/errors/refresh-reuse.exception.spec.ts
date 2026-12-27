/**
 * @file    refresh-reuse.exception.spec.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-11
 * @tc      TC-PLT01-010-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refresh value used a second time is refused with the standard 401 body and no detail (it does not say reuse).
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RefreshReuseException } from './refresh-reuse.exception.js';

describe('RefreshReuseException', () => {
  it('is a BaseException refusal with status 401 and code REFRESH_REUSED', () => {
    const e = new RefreshReuseException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(401);
    expect(e.code).toBe('REFRESH_REUSED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new RefreshReuseException().toBody('req-12345678')).toEqual({ code: 'REFRESH_REUSED', message: RefreshReuseException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(RefreshReuseException.MESSAGE).toBe('Your session has ended. Please sign in again.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new RefreshReuseException(new Error('session s-77 for user hunter2'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/hunter2|s-77/);
  });
});
