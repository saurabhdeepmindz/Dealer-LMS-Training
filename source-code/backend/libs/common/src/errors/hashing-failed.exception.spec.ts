/**
 * @file    hashing-failed.exception.spec.ts
 * @module  Common
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-BE-08
 * @tc      TC-PLT01-008-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when a secret cannot be hashed or checked, the caller gets the standard refusal with one fixed text and the
 * secret is never in the answer or the log.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from './base.exception.js';
import { HashingFailedException } from './hashing-failed.exception.js';

describe('HashingFailedException', () => {
  it('is a BaseException refusal with status 500 and code HASHING_FAILED', () => {
    const e = new HashingFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(500);
    expect(e.code).toBe('HASHING_FAILED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new HashingFailedException().toBody('req-12345678')).toEqual({
      code: 'HASHING_FAILED',
      message: HashingFailedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new HashingFailedException(new Error('argon2 failed for secret hunter2'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/hunter2|argon2/);
  });
});
