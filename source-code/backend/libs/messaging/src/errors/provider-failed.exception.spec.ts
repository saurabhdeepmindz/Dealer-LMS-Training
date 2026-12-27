/**
 * @file    provider-failed.exception.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: ProviderFailedException is a standard refusal with status 502 and code MESSAGE_PROVIDER_FAILED; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ProviderFailedException } from './provider-failed.exception.js';

describe('ProviderFailedException', () => {
  it('is a BaseException refusal with status 502 and code MESSAGE_PROVIDER_FAILED', () => {
    const e = new ProviderFailedException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(502);
    expect(e.code).toBe('MESSAGE_PROVIDER_FAILED');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new ProviderFailedException().toBody('req-12345678')).toEqual({ code: 'MESSAGE_PROVIDER_FAILED', message: ProviderFailedException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(ProviderFailedException.MESSAGE).toBe('The message could not be sent.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new ProviderFailedException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
