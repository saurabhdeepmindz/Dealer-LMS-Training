/**
 * @file    check-failed.exception.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-08
 * @tc      TC-PLT01-007-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: when a security check fails, the answer is a refusal (403) with the standard
 * body and a fixed text; the cause stays for the log and never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CheckFailedException } from './check-failed.exception.js';

describe('CheckFailedException', () => {
  it('is a BaseException refusal with status 403 and code CHECK_FAILED', () => {
    const e = new CheckFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(403);
    expect(e.code).toBe('CHECK_FAILED');
  });

  it('builds the standard body with a fixed message and no fields', () => {
    expect(new CheckFailedException().toBody('req-12345678')).toEqual({
      code: 'CHECK_FAILED',
      message: CheckFailedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('keeps the cause for the log but never puts it in the body', () => {
    const e = new CheckFailedException(new Error('permission lookup: db host 10.1.2.3 refused'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/10\.1\.2\.3|permission lookup|db host/);
  });

  it('does not say whether the check or the thing behind it exists', () => {
    expect(CheckFailedException.MESSAGE).not.toMatch(/token|permission|identity|database|cache/i);
  });
});
