/**
 * @file    code-expired.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CodeExpiredException is a standard refusal with status 410 and code CODE_EXPIRED; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CodeExpiredException } from './code-expired.exception.js';

describe('CodeExpiredException', () => {
  it('is a BaseException refusal with status 410 and code CODE_EXPIRED', () => {
    const e = new CodeExpiredException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(410);
    expect(e.code).toBe('CODE_EXPIRED');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new CodeExpiredException().toBody('req-12345678')).toEqual({ code: 'CODE_EXPIRED', message: CodeExpiredException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(CodeExpiredException.MESSAGE).toBe('The code has expired. Ask for a new one.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new CodeExpiredException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
