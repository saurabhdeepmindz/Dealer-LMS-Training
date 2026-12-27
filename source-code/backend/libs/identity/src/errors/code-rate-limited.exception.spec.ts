/**
 * @file    code-rate-limited.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the error body holds the standard code and message, the wait left, and no personal data.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { CodeRateLimitedException } from './code-rate-limited.exception.js';

describe('CodeRateLimitedException', () => {
  it('is a standard refusal 429 with its own code and a fixed message', () => {
    const e = new CodeRateLimitedException(30);
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code, e.message]).toEqual([429, 'CODE_RATE_LIMITED', CodeRateLimitedException.MESSAGE]);
  });

  it('carries the wait left in seconds, rounded up, and at least one', () => {
    expect(new CodeRateLimitedException(29.2).retryAfterSeconds).toBe(30);
    expect(new CodeRateLimitedException(0).retryAfterSeconds).toBe(1);
    expect(new CodeRateLimitedException(-5).retryAfterSeconds).toBe(1);
    expect(new CodeRateLimitedException(Number.NaN).retryAfterSeconds).toBe(1);
    expect(new CodeRateLimitedException(12).headers['Retry-After']).toBe('12');
  });

  it('gives the standard body with no name, number or code value, whatever the cause', () => {
    const e = new CodeRateLimitedException(30, new Error('number 9876543210 code 123456'));
    const body = e.toBody('req-abcdefgh');
    expect(Object.keys(body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(body)).not.toMatch(/9876543210|123456/);
  });

  it('gives the same body for every number: only the wait field differs, and the wait is a field of the body', () => {
    const a = new CodeRateLimitedException(5).toBody('r-1');
    const b = new CodeRateLimitedException(500).toBody('r-1');
    expect(a.fields).toEqual([{ field: 'retryAfterSeconds', message: '5' }]);
    expect(b.fields).toEqual([{ field: 'retryAfterSeconds', message: '500' }]);
    expect({ ...a, fields: [] }).toEqual({ ...b, fields: [] });
    expect(new CodeRateLimitedException(0).toBody('r-1').fields).toEqual([{ field: 'retryAfterSeconds', message: '1' }]);
  });
});
