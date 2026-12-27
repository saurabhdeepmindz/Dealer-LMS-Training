/**
 * @file    progress-save.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-005
 * @subtask ST-CUS02-005-BE-02
 * @tc      TC-CUS02-005-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each field of a progress save accepts the good value and refuses the bad one by name (a state other than seen, skipped or done, a tip number that is
 * not a whole number from 0, a lesson id or an Idempotency-Key of the wrong length or shape), unknown fields are refused by name, and nothing is accepted when a field is
 * wrong (S03).
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { ProgressSaveDto } from './progress-save.dto.js';

const body = new StrictValidationPipe(ProgressSaveDto.schemas);
const lesson = new StrictValidationPipe(ProgressSaveDto.lessonSchemas);
const key = new StrictValidationPipe(ProgressSaveDto.keySchemas);
const run = (v: unknown) => body.transform(v, { type: 'body' });
const fieldOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};

describe('TC-CUS02-005-S03: a save with a wrong type, length or value is refused naming the field', () => {
  it('S03 accepts a good body: each of the three states, with and without a tip number', () => {
    for (const state of ['seen', 'skipped', 'done']) expect(run({ state, tipIndex: 2 })).toEqual({ state, tipIndex: 2 });
    expect(run({ state: 'seen' })).toEqual({ state: 'seen' });
    expect(run({ state: 'done', tipIndex: 0 })).toEqual({ state: 'done', tipIndex: 0 });
  });
  it('S03 state: any value other than seen, skipped or done is refused by name, and a missing state is refused', () => {
    for (const state of ['started', 'SEEN', 'seen ', '', 'done; drop table', 1, true, null, undefined, ['seen']]) expect(fieldOf({ state }), String(state)).toEqual(['state']);
    expect(fieldOf({ tipIndex: 1 })).toEqual(['state']);
  });
  it('S03 tipIndex: a whole number from 0 is accepted; a negative number, a fraction, a text, a huge number or null is refused by name', () => {
    for (const tipIndex of [-1, 1.5, '2', 100001, null, Number.NaN, [1]]) expect(fieldOf({ state: 'seen', tipIndex }), String(tipIndex)).toEqual(['tipIndex']);
    expect(fieldOf({ state: 'seen', tipIndex: 100000 })).toEqual([]);
  });
  it('S03 refuses every field that is not listed, by name (a customer or tenant identifier cannot be sent)', () => {
    for (const extra of ['customerId', 'customer_id', 'tenantId', 'lessonId', 'savedAt', 'role', '__proto__']) {
      expect(fieldOf(JSON.parse(`{"state":"seen","${extra}":"x"}`)), extra).toEqual([extra]);
    }
  });
  it('S03 refuses a body that is not an object', () => {
    for (const bad of ['text', null, 5, [{ state: 'seen' }]]) expect(() => run(bad), String(bad)).toThrow();
  });
  it('S03 the lesson id of the path: 1 to 64 plain characters; empty, 65, spaces, slashes and a value that is not text are refused', () => {
    const check = (v: unknown) => lesson.transform(v, { type: 'param', data: 'lessonId' });
    expect(check('l1')).toBe('l1');
    expect(check('a'.repeat(64))).toBe('a'.repeat(64));
    for (const bad of ['', 'a'.repeat(65), 'l 1', '../x', 'l1/x', 7, null]) expect(() => check(bad), String(bad)).toThrow();
  });
  it('S03 the Idempotency-Key header: 16 to 64 plain characters; 15, 65, spaces, line breaks and a value that is not text are refused', () => {
    const check = (v: unknown) => key.transform(v, { type: 'param', data: 'idempotencyKey' });
    expect(check('a'.repeat(16))).toBe('a'.repeat(16));
    expect(check('A1_-'.repeat(16))).toBe('A1_-'.repeat(16));
    for (const bad of ['a'.repeat(15), 'a'.repeat(65), 'a'.repeat(16) + ' x', 'a'.repeat(16) + '\n', 5, '']) expect(() => check(bad)).toThrow();
  });
});
