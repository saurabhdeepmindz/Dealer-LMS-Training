/**
 * @file    entry-query.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-02
 * @tc      TC-CUS01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the query of the welcome entry accepts a plain dealer token and en or hi; script text, line breaks, a long value, an unknown field or another language are refused with the standard 422 naming the field.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { EntryQueryDto } from './entry-query.dto.js';

const pipe = new StrictValidationPipe(EntryQueryDto.schemas);
const run = (v: unknown) => pipe.transform(v, { type: 'query' });
const fields = (v: unknown): string[] => {
  try {
    run(v);
    return [];
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return (e as ValidationFailedException).fields.map((f) => f.field);
  }
};

describe('EntryQueryDto', () => {
  it('accepts a plain token with or without a language', () => {
    expect(run({ dealerToken: 'abc.DEF_123-xyz~9' })).toEqual({ dealerToken: 'abc.DEF_123-xyz~9' });
    expect(run({ dealerToken: 'abc', language: 'hi' })).toEqual({ dealerToken: 'abc', language: 'hi' });
  });

  it('S03 refuses script text and line breaks in the dealer token, naming the field', () => {
    for (const bad of ['<script>alert(1)</script>', 'abc\r\nSet-Cookie: x=1', 'abc\ndef', 'a b', "abc'--", 'abc\u2028']) {
      expect(fields({ dealerToken: bad })).toEqual(['dealerToken']);
    }
  });

  it('S03 refuses script text and line breaks in the language, and any language other than en or hi', () => {
    for (const bad of ['hi\r\nX: 1', '<b>', 'fr', 'EN', '']) {
      expect(fields({ dealerToken: 'abc', language: bad })).toEqual(['language']);
    }
  });

  it('refuses a missing, empty, non-text or too long token', () => {
    expect(fields({})).toEqual(['dealerToken']);
    expect(fields({ dealerToken: '' })).toEqual(['dealerToken']);
    expect(fields({ dealerToken: ['a'] })).toEqual(['dealerToken']);
    expect(fields({ dealerToken: 'a'.repeat(513) })).toEqual(['dealerToken']);
  });

  it('refuses a field that is not listed (no extra field is passed on)', () => {
    expect(fields({ dealerToken: 'abc', admin: 'true' })).toEqual(['admin']);
    expect(fields({ dealerToken: 'abc', __proto__x: 1 })).toEqual(['__proto__x']);
  });

  it('accepts only the query: a body or a path value has no schema and is refused', () => {
    expect(() => pipe.transform({ dealerToken: 'abc' }, { type: 'body' })).toThrow(ValidationFailedException);
  });
});
