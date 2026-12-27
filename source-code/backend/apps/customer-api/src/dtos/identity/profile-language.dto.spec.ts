/**
 * @file    profile-language.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-006
 * @subtask ST-CUS01-006-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the language body takes only `language` as en or hi, refuses everything else (also a customer id), and the key header is 16 to 64 plain characters.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { ProfileLanguageDto } from './profile-language.dto.js';

const body = new StrictValidationPipe(ProfileLanguageDto.schemas);
const key = new StrictValidationPipe(ProfileLanguageDto.keySchemas);
const fields = (pipe: StrictValidationPipe, v: unknown, type: 'body' | 'param', data?: string): string[] => {
  try {
    pipe.transform(v, data ? { type, data } : { type });
    return [];
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return (e as ValidationFailedException).fields.map((f) => f.field);
  }
};

describe('ProfileLanguageDto', () => {
  it('accepts en and hi', () => {
    expect(body.transform({ language: 'en' }, { type: 'body' })).toEqual({ language: 'en' });
    expect(body.transform({ language: 'hi' }, { type: 'body' })).toEqual({ language: 'hi' });
  });

  it('refuses a missing language, another value, another case and another type, naming the field', () => {
    expect(fields(body, {}, 'body')).toEqual(['language']);
    for (const bad of ['fr', 'EN', 'en ', '', 1, null, ['en'], { v: 'en' }]) expect(fields(body, { language: bad }, 'body')).toEqual(['language']);
  });

  it('refuses a customer id and any unlisted field: the customer comes from the token', () => {
    expect(fields(body, { language: 'en', customerId: 'c-2' }, 'body')).toEqual(['customerId']);
    expect(fields(body, { language: 'en', tenantId: 't2', admin: true }, 'body').sort()).toEqual(['admin', 'tenantId']);
  });

  it('treats a script or a line break in the value as a refused value, never as text that runs', () => {
    for (const bad of ['<script>alert(1)</script>', 'en\r\nSet-Cookie: a=b', "en'; DROP TABLE customer;--"]) expect(fields(body, { language: bad }, 'body')).toEqual(['language']);
  });

  it('takes the Idempotency-Key header as 16 to 64 plain characters', () => {
    expect(key.transform('a'.repeat(16), { type: 'param', data: 'idempotencyKey' })).toBe('a'.repeat(16));
    expect(key.transform('Ab_-'.repeat(16), { type: 'param', data: 'idempotencyKey' })).toBe('Ab_-'.repeat(16));
    for (const bad of ['short', 'a'.repeat(65), 'a'.repeat(15) + '\n', 'a b'.repeat(8), '']) expect(fields(key, bad, 'param', 'idempotencyKey')).toEqual(['idempotencyKey']);
  });
});
