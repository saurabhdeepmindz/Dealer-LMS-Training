/**
 * @file    code-verify.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-005
 * @subtask ST-CUS01-005-BE-02
 * @tc      TC-CUS01-005-S06 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each field of the code check accepts the good value and refuses the bad one by name; a code that is not six digits is refused naming the field; unknown fields are refused.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { CodeVerifyDto } from './code-verify.dto.js';

const body = new StrictValidationPipe(CodeVerifyDto.schemas);
const key = new StrictValidationPipe(CodeVerifyDto.keySchemas);
const good = (over: Record<string, unknown> = {}) => ({ registrationId: 'tenant1.random.signature', code: '482915', ...over });
const run = (v: unknown) => body.transform(v, { type: 'body' });
const fieldOf = (v: unknown): string[] => {
  try {
    run(v);
  } catch (e) {
    return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field);
  }
  return [];
};

describe('CodeVerifyDto.schemas', () => {
  it('accepts a good body, and a code with leading zeros', () => {
    expect(run(good())).toEqual(good());
    expect(fieldOf(good({ code: '000123' }))).toEqual([]);
  });

  it('S06 code: exactly six digits; five, seven, letters, spaces, signs, a number or nothing are refused by name', () => {
    for (const code of ['12345', '1234567', 'abcdef', '12 456', '12345a', '+12345', '１２３４５６', '123\n56', '', 482915, null, undefined, ['482915']]) expect(fieldOf(good({ code })), String(code)).toEqual(['code']);
  });

  it('registrationId: wrong shape is refused by name', () => {
    for (const registrationId of ['', 'short', 'a b c d e f g h', 'good.value\r\nX-Evil: 1', '<script>', 'x'.repeat(513), 5, undefined]) expect(fieldOf(good({ registrationId })), String(registrationId)).toEqual(['registrationId']);
  });

  it('refuses every field that is not listed, by name', () => {
    for (const extra of ['tenantId', 'customerId', 'mobile', 'role', '__proto__']) {
      expect(fieldOf(JSON.parse(`{"registrationId":"tenant1.random.sig","code":"482915","${extra}":"x"}`)), extra).toEqual([extra]);
    }
  });

  it('refuses an empty body naming both fields, and a body that is not an object', () => {
    expect(fieldOf({}).sort()).toEqual(['code', 'registrationId']);
    expect(() => run('482915')).toThrow();
    expect(() => run(null)).toThrow();
  });
});

describe('CodeVerifyDto.keySchemas', () => {
  const check = (v: unknown) => key.transform(v, { type: 'param', data: 'idempotencyKey' });
  it('accepts 16 to 64 plain characters and refuses the rest', () => {
    expect(check('a'.repeat(16))).toBe('a'.repeat(16));
    for (const bad of ['a'.repeat(15), 'a'.repeat(65), 'a'.repeat(16) + ' x', 5, '']) expect(() => check(bad)).toThrow();
  });
});
