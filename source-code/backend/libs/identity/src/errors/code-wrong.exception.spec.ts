/**
 * @file    code-wrong.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CodeWrongException is a standard refusal with status 401 and code CODE_WRONG; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CodeWrongException } from './code-wrong.exception.js';

describe('CodeWrongException', () => {
  it('is a BaseException refusal with status 401 and code CODE_WRONG', () => {
    const e = new CodeWrongException(3);
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(401);
    expect(e.code).toBe('CODE_WRONG');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new CodeWrongException(3).toBody('req-12345678')).toEqual({ code: 'CODE_WRONG', message: CodeWrongException.MESSAGE, requestId: 'req-12345678', fields: [{ field: 'triesLeft', message: '3' }] });
    expect(CodeWrongException.MESSAGE).toBe('The code is not correct.');
  });

  it('carries triesLeft as a field of the standard body for the screen, and nothing else', () => {
    const e = new CodeWrongException(3);
    expect(e.toBody('req-12345678').fields).toEqual([{ field: 'triesLeft', message: '3' }]);
    expect(e.triesLeft).toBe(3);
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new CodeWrongException(3, new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
