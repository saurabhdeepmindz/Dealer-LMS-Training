/**
 * @file    internal-error.exception.spec.ts
 * @module  Core
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: checks the fixed 500 failure of the platform.
 */
import { BaseException } from '@libs/common';
import { describe, expect, it } from 'vitest';
import { InternalErrorException } from './internal-error.exception.js';

describe('InternalErrorException', () => {
  /**
   * @tc TC-PLT01-011-S03
   * @ac AC-US-PLT01-011-03
   * @owasp A05 AC-SEC-PLT-30
   * Given an internal failure, when the body is built, then it is the fixed 500 body without the cause.
   */
  it('TC-PLT01-011-S03 is a 500 with a fixed code and text, whatever the cause says', () => {
    const e = new InternalErrorException(new Error('SELECT * FROM users at /app/db.ts:3:1'));
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    const body = e.toBody('req-1234');
    expect(body).toEqual({
      code: 'INTERNAL_ERROR',
      message: 'Something went wrong. Quote the request id to support.',
      requestId: 'req-1234',
      fields: [],
    });
    expect(JSON.stringify(body)).not.toContain('SELECT');
  });

  it('keeps the cause for the log only', () => {
    const cause = new Error('db down');
    expect(new InternalErrorException(cause).cause).toBe(cause);
    expect(new InternalErrorException().cause).toBeUndefined();
  });
});
