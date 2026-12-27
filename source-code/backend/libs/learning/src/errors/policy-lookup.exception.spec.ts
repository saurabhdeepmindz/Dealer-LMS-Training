/**
 * @file    policy-lookup.exception.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-08
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: PolicyLookupException is the refusal of a failed setting or stage lookup (fail closed): status 403 with the standard body, no detail of what failed, and the cause kept for the log only.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { PolicyLookupException } from './policy-lookup.exception.js';

describe('PolicyLookupException', () => {
  it('is a BaseException refusal with status 403 and the code CHECK_FAILED', () => {
    const e = new PolicyLookupException();
    expect(e).toBeInstanceOf(BaseException);
    expect([e.status, e.code]).toEqual([403, 'CHECK_FAILED']);
  });

  it('builds the standard body with a fixed message', () => {
    expect(new PolicyLookupException().toBody('req-12345678')).toEqual({ code: 'CHECK_FAILED', message: 'The request could not be allowed.', requestId: 'req-12345678', fields: [] });
  });

  it('keeps the cause for the log only: the body never names the setting, the store or the stage', () => {
    const e = new PolicyLookupException(new Error('settings store timed out for tenant t-9'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/settings|store|t-9|timed/i);
  });
});
