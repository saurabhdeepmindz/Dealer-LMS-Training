/**
 * @file    rate-limited.exception.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-07
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a request past the rate limit is answered 429 with the standard body and the
 * limit headers, the same for every caller, with no detail.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RateLimitedException } from './rate-limited.exception.js';

const e = new RateLimitedException({ limit: 5, retryAfterSeconds: 42 });

describe('RateLimitedException', () => {
  it('is a BaseException with status 429 and the code RATE_LIMITED', () => {
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(429);
    expect(e.code).toBe('RATE_LIMITED');
  });

  it('builds the standard body (code, message, requestId, fields) with a fixed message', () => {
    expect(e.toBody('req-12345678')).toEqual({
      code: 'RATE_LIMITED',
      message: RateLimitedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [],
    });
  });

  it('carries the limit headers: Retry-After, X-RateLimit-Limit, X-RateLimit-Remaining 0', () => {
    expect(e.headers).toEqual({ 'Retry-After': '42', 'X-RateLimit-Limit': '5', 'X-RateLimit-Remaining': '0' });
  });

  it('never gives a smaller retry than 1 second and never a fraction', () => {
    expect(new RateLimitedException({ limit: 5, retryAfterSeconds: 0 }).headers['Retry-After']).toBe('1');
    expect(new RateLimitedException({ limit: 5, retryAfterSeconds: 2.2 }).headers['Retry-After']).toBe('3');
  });

  it('keeps the rule name and the caller key out of the body and the headers (same answer for every caller)', () => {
    const text = JSON.stringify([e.toBody('r'), e.headers, e.message]);
    expect(text).not.toMatch(/sign-in|10\.0\.0|mobile/i);
  });
});
