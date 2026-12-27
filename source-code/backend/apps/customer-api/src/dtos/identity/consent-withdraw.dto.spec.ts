/**
 * @file    consent-withdraw.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-03
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the withdrawal body takes only the two booleans, refuses everything else (also a customer id and the learning record), and the key header is 16 to 64 plain characters.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { ConsentWithdrawDto } from './consent-withdraw.dto.js';

const body = new StrictValidationPipe(ConsentWithdrawDto.schemas);
const key = new StrictValidationPipe(ConsentWithdrawDto.keySchemas);
const fields = (pipe: StrictValidationPipe, v: unknown, type: 'body' | 'param', data?: string): string[] => {
  try {
    pipe.transform(v, data ? { type, data } : { type });
    return [];
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return (e as ValidationFailedException).fields.map((f) => f.field);
  }
};

describe('ConsentWithdrawDto', () => {
  it('accepts either boolean, both, or none', () => {
    expect(body.transform({ messages: true }, { type: 'body' })).toEqual({ messages: true });
    expect(body.transform({ improveLessons: true, messages: false }, { type: 'body' })).toEqual({ improveLessons: true, messages: false });
    expect(body.transform({}, { type: 'body' })).toEqual({});
  });

  it('refuses a value that is not a boolean', () => {
    expect(fields(body, { messages: 'yes' }, 'body')).toEqual(['messages']);
    expect(fields(body, { improveLessons: 1 }, 'body')).toEqual(['improveLessons']);
  });

  it('refuses the learning record, a customer id and any unlisted field: the customer comes from the token', () => {
    expect(fields(body, { learningRecord: true }, 'body')).toEqual(['learningRecord']);
    expect(fields(body, { messages: true, customerId: 'c-2' }, 'body')).toEqual(['customerId']);
  });

  it('takes the Idempotency-Key header as 16 to 64 plain characters', () => {
    expect(key.transform('a'.repeat(16), { type: 'param', data: 'Idempotency-Key' })).toBe('a'.repeat(16));
    expect(key.transform('Ab_-'.repeat(16), { type: 'param', data: 'Idempotency-Key' })).toBe('Ab_-'.repeat(16));
    for (const bad of ['short', 'a'.repeat(65), 'a'.repeat(15) + '\n', 'a b'.repeat(8), '']) expect(fields(key, bad, 'param', 'Idempotency-Key')).toEqual(['Idempotency-Key']);
  });
});
