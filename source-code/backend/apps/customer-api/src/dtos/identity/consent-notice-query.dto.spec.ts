/**
 * @file    consent-notice-query.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent notice query accepts en, hi or nothing, and refuses any other language, hostile text and any unlisted field.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import { ConsentNoticeQueryDto } from './consent-notice-query.dto.js';

const pipe = new StrictValidationPipe(ConsentNoticeQueryDto.schemas);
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

describe('ConsentNoticeQueryDto', () => {
  it('accepts en, hi or no language', () => {
    expect(run({})).toEqual({});
    expect(run({ language: 'en' })).toEqual({ language: 'en' });
    expect(run({ language: 'hi' })).toEqual({ language: 'hi' });
  });

  it('refuses another language and hostile text, naming the field', () => {
    for (const bad of ['fr', 'EN', '', '<script>', 'en\r\nX: 1']) expect(fields({ language: bad })).toEqual(['language']);
  });

  it('refuses a field that is not listed', () => {
    expect(fields({ language: 'en', tenantId: 't2' })).toEqual(['tenantId']);
  });
});
