/**
 * @file    submit-answers.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-005
 * @subtask ST-CUS06-005-BE-02
 * @tc      TC-CUS06-005-S04 (shape part)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: SubmitAnswersDto checks the shape of a submit: the attempt id of the path, the Idempotency-Key header and a list of answers, each a question id with an option of 1 to 3 (an answer with no option is a skip). It refuses an unknown field (a score, a customer or tenant id cannot be sent), a bad type or length and an option outside 1 to 3. Whether the questions belong to the attempt and appear once is checked inside the submit transaction.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { SubmitAnswersDto } from './submit-answers.dto.js';

const body = new StrictValidationPipe(SubmitAnswersDto.schemas);
const param = new StrictValidationPipe(SubmitAnswersDto.paramSchemas);
const key = new StrictValidationPipe(SubmitAnswersDto.keySchemas);
const run = (v: unknown) => body.transform(v, { type: 'body' });
const fieldsOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};

describe('SubmitAnswersDto body', () => {
  it('accepts a list of answers with options 1 to 3 and skips (no option)', () => {
    const good = { answers: [{ questionId: 'q-1', option: 1 }, { questionId: 'q-2', option: 3 }, { questionId: 'q-3' }] };
    expect(run(good)).toEqual(good);
    expect(run({ answers: [] })).toEqual({ answers: [] });
  });

  it('refuses an option outside 1 to 3 or not a whole number, naming the field', () => {
    for (const option of [0, 4, -1, 1.5, '2', true, null, [1]]) expect(fieldsOf({ answers: [{ questionId: 'q-1', option }] }), String(option)).toEqual(['answers[0].option']);
  });

  it('refuses a question id that is empty, too long, odd or not text', () => {
    for (const questionId of ['', 'x'.repeat(65), 'q 1', '../x', 7, null]) expect(fieldsOf({ answers: [{ questionId, option: 1 }] }), String(questionId)).toEqual(['answers[0].questionId']);
    expect(fieldsOf({ answers: [{ option: 1 }] })).toEqual(['answers[0].questionId']);
  });

  it('refuses a list that is missing, too long or not a list', () => {
    expect(fieldsOf({})).toEqual(['answers']);
    expect(fieldsOf({ answers: 'x' })).toEqual(['answers']);
    expect(fieldsOf({ answers: Array.from({ length: 101 }, (_, i) => ({ questionId: `q-${i}`, option: 1 })) })).toEqual(['answers']);
  });

  it('refuses every field that is not listed, by name (a score, a pass flag, a customer or tenant id)', () => {
    for (const extra of ['score', 'passed', 'correct', 'customerId', 'tenantId', 'attemptId', 'status']) {
      expect(fieldsOf(JSON.parse(`{"answers":[],"${extra}":"x"}`)), extra).toEqual([extra]);
    }
    expect(fieldsOf({ answers: [{ questionId: 'q-1', option: 1, right: 2 }] })).toEqual(['answers[0].right']);
  });

  it('refuses a body that is not an object', () => {
    for (const bad of ['text', null, 5, [{ answers: [] }]]) expect(() => run(bad), String(bad)).toThrow();
  });
});

describe('SubmitAnswersDto path and header', () => {
  it('takes an attempt id that is a UUID and refuses anything else', () => {
    const check = (v: unknown) => param.transform(v, { type: 'param', data: 'attemptId' });
    const id = '3f2b8c1e-4d5a-4e6f-8a9b-0c1d2e3f4a5b';
    expect(check(id)).toBe(id);
    for (const bad of ['', 'a1', id + 'x', '../x', 7, null]) expect(() => check(bad), String(bad)).toThrow();
  });

  it('takes an Idempotency-Key of 16 to 64 plain characters and refuses others', () => {
    const check = (v: unknown) => key.transform(v, { type: 'param', data: 'idempotencyKey' });
    expect(check('a'.repeat(16))).toBe('a'.repeat(16));
    for (const bad of ['a'.repeat(15), 'a'.repeat(65), 'a'.repeat(16) + ' x', 5, '']) expect(() => check(bad)).toThrow();
  });
});

describe('SubmitAnswersDto.toSubmitBody', () => {
  it('turns an answer with no option into a skip (null) and keeps the order', () => {
    expect(SubmitAnswersDto.toSubmitBody({ answers: [{ questionId: 'q-1', option: 2 }, { questionId: 'q-2' }] })).toEqual({ answers: [{ questionId: 'q-1', option: 2 }, { questionId: 'q-2', option: null }] });
  });
});
