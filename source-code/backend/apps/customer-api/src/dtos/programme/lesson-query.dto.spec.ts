/**
 * @file    lesson-query.dto.spec.ts
 * @module  Customer API
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: LessonQueryDto names and checks the fields of API-PRG-03: the lesson id of the path (plain letters, digits, underscore and dash, up to 64), the language (en or hi) and the vehicle model id of the query; every field that is not listed (a tenant, a customer, a stage) is refused by name before any work starts.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { LessonQueryDto } from './lesson-query.dto.js';

const query = new StrictValidationPipe(LessonQueryDto.schemas);
const param = new StrictValidationPipe(LessonQueryDto.paramSchemas);
const run = (v: unknown) => query.transform(v, { type: 'query' });
const fieldOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};
const lessonOf = (v: unknown): string => param.transform(v, { type: 'param', data: 'lessonId' }) as string;

describe('LessonQueryDto: the query', () => {
  it('accepts no field at all, and each field with a good value', () => {
    expect(run({})).toEqual({});
    expect(run({ language: 'hi', modelId: 'm1' })).toEqual({ language: 'hi', modelId: 'm1' });
    expect(run({ language: 'en' })).toEqual({ language: 'en' });
    expect(run({ modelId: 'City-100_a'.padEnd(64, 'x') })).toBeDefined();
  });

  it('refuses a language that is not en or hi, by name', () => {
    for (const language of ['fr', 'EN', '', 'en-IN', 5, null, ['en']]) expect(fieldOf({ language }), String(language)).toEqual(['language']);
  });

  it('refuses a model id that is empty, too long, has markup or path characters or is not text, by name', () => {
    for (const modelId of ['', 'x'.repeat(65), '<script>', '../x', 'a b', 'a;b', 7, null]) expect(fieldOf({ modelId }), String(modelId)).toEqual(['modelId']);
  });

  it('refuses every field that is not listed (a tenant, a customer, a stage, a lesson in the query)', () => {
    for (const extra of ['tenantId', 'customerId', 'stageId', 'lessonId', 'limit', '__proto__']) expect(fieldOf(JSON.parse(`{"${extra}":"x"}`)), extra).toEqual([extra]);
  });
});

describe('LessonQueryDto: the lesson id of the path', () => {
  it('accepts a plain id up to 64 characters', () => {
    expect(lessonOf('l1')).toBe('l1');
    expect(lessonOf('helmet-tips_2')).toBe('helmet-tips_2');
    expect(lessonOf('a'.repeat(64))).toHaveLength(64);
  });

  it('refuses an empty id, one over 64 characters, and any id with a path, markup or space character', () => {
    for (const id of ['', 'a'.repeat(65), '../x', 'a/b', 'a b', '<b>', 'a%20b', 'a;b', 5, null]) expect(() => lessonOf(id), String(id)).toThrow();
  });
});
