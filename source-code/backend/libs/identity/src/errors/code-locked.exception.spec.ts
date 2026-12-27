/**
 * @file    code-locked.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: CodeLockedException is a standard refusal with status 423 and code CODE_LOCKED; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CodeLockedException } from './code-locked.exception.js';

describe('CodeLockedException', () => {
  it('is a BaseException refusal with status 423 and code CODE_LOCKED', () => {
    const e = new CodeLockedException('2027-01-01T10:00:00.000Z');
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(423);
    expect(e.code).toBe('CODE_LOCKED');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new CodeLockedException('2027-01-01T10:00:00.000Z').toBody('req-12345678')).toEqual({ code: 'CODE_LOCKED', message: CodeLockedException.MESSAGE, requestId: 'req-12345678', fields: [{ field: 'lockedUntil', message: '2027-01-01T10:00:00.000Z' }] });
    expect(CodeLockedException.MESSAGE).toBe('Too many wrong codes. Try again later.');
  });

  it('carries lockedUntil as a field of the standard body for the screen, and nothing else', () => {
    const e = new CodeLockedException('2027-01-01T10:00:00.000Z');
    expect(e.toBody('req-12345678').fields).toEqual([{ field: 'lockedUntil', message: '2027-01-01T10:00:00.000Z' }]);
    expect(e.lockedUntil).toBe('2027-01-01T10:00:00.000Z');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new CodeLockedException('2027-01-01T10:00:00.000Z', new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
