/**
 * @file    register.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-02
 * @tc      TC-CUS01-003-S01 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each field of the registration accepts the good value and refuses the bad one by name, unknown fields are refused, and hostile text is refused or kept as plain text.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { RegisterDto } from './register.dto.js';

const body = new StrictValidationPipe(RegisterDto.schemas);
const key = new StrictValidationPipe(RegisterDto.keySchemas);
const good = (over: Record<string, unknown> = {}) => ({ name: 'Asha Verma', mobile: '9876543210', dealerToken: 'abc123.def456-xyz', language: 'en', consent: { learningRecord: true, messages: true, improveLessons: false }, ...over });
const run = (v: unknown) => body.transform(v, { type: 'body' });
const fieldOf = (v: unknown): string[] => {
  try {
    run(v);
  } catch (e) {
    return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field);
  }
  return [];
};

describe('RegisterDto.schemas', () => {
  it('accepts a good body, with and without the optional fields', () => {
    expect(run(good())).toEqual(good());
    const { language: _l, ...noLanguage } = good();
    expect(fieldOf(noLanguage)).toEqual([]);
    expect(fieldOf(good({ consent: { learningRecord: true } }))).toEqual([]);
  });

  it('name: 2 to 80 plain characters; one below, one above, and markup are refused by name', () => {
    expect(fieldOf(good({ name: 'Al' }))).toEqual([]);
    expect(fieldOf(good({ name: 'x'.repeat(80) }))).toEqual([]);
    for (const name of ['A', '', 'x'.repeat(81), '<script>alert(1)</script>', 'Asha\u0000', 'Asha\u202e', 42, null]) expect(fieldOf(good({ name })), String(name)).toEqual(['name']);
  });

  it('name: keeps an apostrophe, a hyphen, accents and Hindi as plain text', () => {
    for (const name of ["O'Brien", 'Anne-Marie', 'Zoë Müller', 'आशा वर्मा']) expect(fieldOf(good({ name }))).toEqual([]);
  });

  it('mobile: the pattern of the contract; letters, spaces, short and long are refused by name', () => {
    for (const mobile of ['9876543210', '+9876543210', '919876543210', '+919876543210']) expect(fieldOf(good({ mobile }))).toEqual([]);
    for (const mobile of ['987654321', '98765432101234', 'abcdefghij', '98765 43210', "9876543210'; drop table customer;--", '', 9876543210]) expect(fieldOf(good({ mobile })), String(mobile)).toEqual(['mobile']);
  });

  it('dealerToken: letters, digits and . _ ~ - only; line breaks and markup are refused by name', () => {
    expect(fieldOf(good({ dealerToken: 'a.b_c~d-e1' + 'x'.repeat(10) }))).toEqual([]);
    for (const dealerToken of ['', 'short', 'good-token\r\nX-Evil: 1', '<script>', 'a b c d e f g h', 'x'.repeat(513), undefined]) expect(fieldOf(good({ dealerToken })), String(dealerToken)).toEqual(['dealerToken']);
  });

  it('language: en or hi only', () => {
    for (const language of ['en', 'hi']) expect(fieldOf(good({ language }))).toEqual([]);
    for (const language of ['fr', 'EN', '', 1]) expect(fieldOf(good({ language }))).toEqual(['language']);
  });

  it('consent: the learning record is a boolean and required; the optional choices are booleans; no other choice', () => {
    expect(fieldOf(good({ consent: {} }))).toEqual(['consent.learningRecord']);
    expect(fieldOf(good({ consent: { learningRecord: 'yes' } }))).toEqual(['consent.learningRecord']);
    expect(fieldOf(good({ consent: { learningRecord: true, messages: 'yes' } }))).toEqual(['consent.messages']);
    expect(fieldOf(good({ consent: { learningRecord: true, tracking: true } }))).toEqual(['consent.tracking']);
    expect(fieldOf(good({ consent: undefined }))).toEqual(['consent']);
  });

  it('refuses every field that is not listed, by name, so a body cannot name a tenant, a dealer or a customer', () => {
    for (const extra of ['tenantId', 'dealerId', 'customerId', 'role', 'admin', '__proto__']) {
      const out = fieldOf(JSON.parse(`{"name":"Asha Verma","mobile":"9876543210","dealerToken":"abc123.def456","consent":{"learningRecord":true},"${extra}":"x"}`));
      expect(out, extra).toEqual([extra]);
    }
  });

  it('refuses a body that is not an object, and an empty body, naming the missing fields', () => {
    expect(() => run('text')).toThrow();
    expect(() => run(null)).toThrow();
    expect(fieldOf({}).sort()).toEqual(['consent', 'dealerToken', 'mobile', 'name']);
  });
});

describe('RegisterDto.keySchemas', () => {
  const check = (v: unknown) => key.transform(v, { type: 'param', data: 'idempotencyKey' });
  it('accepts 16 to 64 plain characters', () => {
    expect(check('a'.repeat(16))).toBe('a'.repeat(16));
    expect(check('A1_-'.repeat(16))).toBe('A1_-'.repeat(16));
  });
  it('refuses 15, 65, spaces, line breaks and a value that is not text', () => {
    for (const bad of ['a'.repeat(15), 'a'.repeat(65), 'a'.repeat(16) + ' x', 'a'.repeat(16) + '\n', 5, '']) expect(() => check(bad)).toThrow();
  });
});
