/**
 * @file    code-request.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each field of the code request accepts the good value and refuses the bad one by name, and unknown fields are refused.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { CodeRequestDto } from './code-request.dto.js';

const body = new StrictValidationPipe(CodeRequestDto.schemas);
const key = new StrictValidationPipe(CodeRequestDto.keySchemas);
const run = (v: unknown) => body.transform(v, { type: 'body' });
const fieldOf = (v: unknown): string[] => {
  try {
    run(v);
  } catch (e) {
    return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field);
  }
  return [];
};

describe('CodeRequestDto.schemas', () => {
  it('accepts a good body', () => {
    expect(run({ registrationId: 'tenant1.random.signature' })).toEqual({ registrationId: 'tenant1.random.signature' });
  });

  it('registrationId: wrong shape is refused by name', () => {
    for (const registrationId of ['', 'short', 'a b c d e f g h', 'good.value\r\nX-Evil: 1', '<script>alert(1)</script>', 'x'.repeat(513), 42, null, undefined]) expect(fieldOf({ registrationId }), String(registrationId)).toEqual(['registrationId']);
    expect(fieldOf({ registrationId: 'x'.repeat(512) })).toEqual([]);
  });

  it('refuses every field that is not listed, by name', () => {
    for (const extra of ['tenantId', 'mobile', 'customerId', 'role', '__proto__']) {
      expect(fieldOf(JSON.parse(`{"registrationId":"tenant1.random.sig","${extra}":"x"}`)), extra).toEqual([extra]);
    }
  });

  it('refuses a body that is not an object, and an empty body', () => {
    expect(() => run('text')).toThrow();
    expect(() => run(null)).toThrow();
    expect(fieldOf({})).toEqual(['registrationId']);
  });
});

describe('CodeRequestDto.keySchemas', () => {
  const check = (v: unknown) => key.transform(v, { type: 'param', data: 'idempotencyKey' });
  it('accepts 16 to 64 plain characters', () => {
    expect(check('a'.repeat(16))).toBe('a'.repeat(16));
    expect(check('A1_-'.repeat(16))).toBe('A1_-'.repeat(16));
  });
  it('refuses 15, 65, spaces, line breaks and a value that is not text', () => {
    for (const bad of ['a'.repeat(15), 'a'.repeat(65), 'a'.repeat(16) + ' x', 'a'.repeat(16) + '\n', 5, '']) expect(() => check(bad)).toThrow();
  });
});
