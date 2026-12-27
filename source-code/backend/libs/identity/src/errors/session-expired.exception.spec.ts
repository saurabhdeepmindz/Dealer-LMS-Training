/**
 * @file    session-expired.exception.spec.ts
 * @module  Identity
 * @story   US-PLT01-010
 * @subtask ST-PLT01-010-BE-10
 * @tc      TC-PLT01-010-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a request on an idle, old or ended session is refused with the standard 401 body and no detail.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { SessionExpiredException } from './session-expired.exception.js';

describe('SessionExpiredException', () => {
  it('is a BaseException refusal with status 401 and code SESSION_EXPIRED', () => {
    const e = new SessionExpiredException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(401);
    expect(e.code).toBe('SESSION_EXPIRED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new SessionExpiredException().toBody('req-12345678')).toEqual({ code: 'SESSION_EXPIRED', message: SessionExpiredException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(SessionExpiredException.MESSAGE).toBe('Your session has ended. Please sign in again.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new SessionExpiredException(new Error('session s-77 for user hunter2'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/hunter2|s-77/);
  });
});
