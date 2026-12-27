/**
 * @file    request-limits.policy.spec.ts
 * @module  Security
 * @story   US-PLT01-007
 * @subtask ST-PLT01-007-BE-03
 * @tc      TC-PLT01-007-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a list request that asks for a page larger than the stated maximum (or a size
 * that is not a positive whole number) is refused with the standard error naming the field.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { RequestLimitsPolicy } from './request-limits.policy.js';

const policy = new RequestLimitsPolicy({ maxPageSize: 100 });
const refusal = (fn: () => void): BaseException => {
  try {
    fn();
  } catch (e) {
    return e as BaseException;
  }
  throw new Error('expected a refusal');
};

describe('RequestLimitsPolicy.assertWithin', () => {
  it('accepts a page size from 1 up to and including the maximum', () => {
    expect(() => policy.assertWithin(1)).not.toThrow();
    expect(() => policy.assertWithin(100)).not.toThrow();
  });

  it('refuses a page size above the maximum with the standard error naming the field (422)', () => {
    const e = refusal(() => policy.assertWithin(101));
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(422);
    expect(e.toBody('req-12345678')).toEqual({
      code: 'PAGE_SIZE_TOO_LARGE',
      message: expect.any(String),
      requestId: 'req-12345678',
      fields: [{ field: 'pageSize', message: expect.any(String) }],
    });
  });

  it.each([0, -5, 1.5, Number.NaN, Number.POSITIVE_INFINITY, '50', null, undefined, {}])(
    'refuses %j: not a positive whole number',
    (bad) => {
      expect(refusal(() => policy.assertWithin(bad)).status).toBe(422);
    },
  );

  it('does not put the limit or the asked value into the message (no detail)', () => {
    const e = refusal(() => policy.assertWithin(999999));
    expect(JSON.stringify(e.toBody('r'))).not.toContain('999999');
  });

  it('refuses at start when the configured maximum is not a positive whole number (fail closed)', () => {
    expect(() => new RequestLimitsPolicy({ maxPageSize: 0 })).toThrow();
    expect(() => new RequestLimitsPolicy({ maxPageSize: Number.NaN })).toThrow();
  });
});
