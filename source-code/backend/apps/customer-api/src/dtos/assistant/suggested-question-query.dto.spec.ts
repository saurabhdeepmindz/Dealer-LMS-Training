/**
 * @file    suggested-question-query.dto.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-BE-02
 * @tc      TC-CUS04-002-N01, V01, V02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the query of API-AST-02 takes a page size of 1 to 100, a cursor, a search of up to 50 characters and a topic, and nothing else.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { SuggestedQuestionQueryDto } from './suggested-question-query.dto.js';

const pipe = new StrictValidationPipe(SuggestedQuestionQueryDto.schemas);
const run = (v: unknown) => pipe.transform(v, { type: 'query' });
const fieldOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};

describe('SuggestedQuestionQueryDto', () => {
  it('accepts no field, and each field at its limits, Hindi words included', () => {
    expect(run({})).toEqual({});
    expect(run({ limit: '100', cursor: '20', search: 'a'.repeat(50), topic: 'Helmet' })).toMatchObject({ limit: 100 });
    expect(fieldOf({ search: 'हेलमेट कैसे पहनें?', topic: 'सुरक्षा' })).toEqual([]);
  });

  it('refuses a page size outside 1 to 100 and a bad cursor', () => {
    for (const limit of [0, 101, 1.5, 'many']) expect(fieldOf({ limit }), String(limit)).toEqual(['limit']);
    for (const cursor of ['-1', 'abc', '']) expect(fieldOf({ cursor }), cursor).toEqual(['cursor']);
  });

  it('refuses a search of 51 characters or with markup, and a bad topic', () => {
    for (const search of ['a'.repeat(51), '<script>', 'a;b']) expect(fieldOf({ search }), search).toEqual(['search']);
    for (const topic of ['', '<b>', 'a'.repeat(81)]) expect(fieldOf({ topic }), topic).toEqual(['topic']);
  });

  it('refuses every field that is not listed', () => {
    for (const extra of ['tenantId', 'customerId', 'sort', 'language']) expect(fieldOf({ [extra]: 'x' }), extra).toEqual([extra]);
  });
});
