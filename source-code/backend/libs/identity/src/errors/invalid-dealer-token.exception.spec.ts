/**
 * @file    invalid-dealer-token.exception.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-13
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: InvalidDealerTokenException is a standard refusal with status 403 and code INVALID_DEALER_TOKEN; its fixed message holds no personal data and its
 * cause never reaches the body.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { InvalidDealerTokenException } from './invalid-dealer-token.exception.js';

describe('InvalidDealerTokenException', () => {
  it('is a BaseException refusal with status 403 and code INVALID_DEALER_TOKEN', () => {
    const e = new InvalidDealerTokenException();
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(403);
    expect(e.code).toBe('INVALID_DEALER_TOKEN');
  });

  it('builds the standard body with a fixed message', () => {
    expect(new InvalidDealerTokenException().toBody('req-12345678')).toEqual({ code: 'INVALID_DEALER_TOKEN', message: InvalidDealerTokenException.MESSAGE, requestId: 'req-12345678', fields: [] });
    expect(InvalidDealerTokenException.MESSAGE).toBe('This link or form cannot be used. Start again from the QR code.');
  });

  it('keeps the cause for the log only and the body never carries it', () => {
    const e = new InvalidDealerTokenException(new Error('customer 98XXXXXX12 code 123456 dealer d-77'));
    expect(e.cause).toBeInstanceOf(Error);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/98XXXXXX12|123456|d-77/);
  });
});
