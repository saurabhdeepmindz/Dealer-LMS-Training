/**
 * @file    strict-validation.pipe.spec.ts
 * @module  Core
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-01
 * @tc      TC-PLT01-002-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the pipe lets a request through only when every field has the right type, length, format and range and no
 * unknown field is present; otherwise it refuses with the standard 422 naming every broken field, and it hands nothing on.
 */
import { describe, expect, it } from 'vitest';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';
import { StrictValidationPipe } from './strict-validation.pipe.js';

const body = {
  name: { type: 'string', max: 20, min: 1 },
  email: { type: 'string', max: 60, format: 'email' },
  age: { type: 'integer', min: 0, max: 120 },
  active: { type: 'boolean', optional: true },
  role: { type: 'enum', values: ['admin', 'viewer'] },
  tags: { type: 'array', max: 3, items: { type: 'string', max: 10 }, optional: true },
  address: { type: 'object', optional: true, fields: { postcode: { type: 'string', max: 6, pattern: /^[0-9]{6}$/ } } },
} as const;
const pipe = new StrictValidationPipe({ body, query: { page: { type: 'integer', min: 1, max: 1000, optional: true } }, param: { id: { type: 'string', max: 36, format: 'uuid' } } });
const good = { name: 'Asha', email: 'asha@example.test', age: 30, role: 'viewer' };
const meta = (type: 'body' | 'query' | 'param', data?: string) => ({ type, data }) as never;
const refused = (value: unknown, m = meta('body')): ValidationFailedException => {
  try {
    pipe.transform(value, m);
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return e as ValidationFailedException;
  }
  throw new Error('was not refused');
};
const names = (e: ValidationFailedException) => e.fields.map((f) => f.field);

describe('StrictValidationPipe', () => {
  it('returns a copy of a valid body', () => {
    const out = pipe.transform(good, meta('body')) as Record<string, unknown>;
    expect(out).toEqual(good);
    expect(out).not.toBe(good);
  });

  it('accepts optional fields and a nested object', () => {
    const v = { ...good, active: true, tags: ['a', 'b'], address: { postcode: '110001' } };
    expect(pipe.transform(v, meta('body'))).toEqual(v);
  });

  it.each([
    ['a number where text is expected', { ...good, name: 42 }, 'name'],
    ['text that is too long', { ...good, name: 'x'.repeat(21) }, 'name'],
    ['text that is too short', { ...good, name: '' }, 'name'],
    ['a bad e-mail format', { ...good, email: 'not-an-email' }, 'email'],
    ['a number out of range', { ...good, age: 121 }, 'age'],
    ['a fraction where a whole number is expected', { ...good, age: 3.5 }, 'age'],
    ['text where a whole number is expected', { ...good, age: '30' }, 'age'],
    ['a value outside the allowed list', { ...good, role: 'root' }, 'role'],
    ['a flag that is not true or false', { ...good, active: 'yes' }, 'active'],
    ['too many list items', { ...good, tags: ['a', 'b', 'c', 'd'] }, 'tags'],
    ['a bad item in a list', { ...good, tags: ['a', 7] }, 'tags[1]'],
    ['a bad nested field', { ...good, address: { postcode: '12' } }, 'address.postcode'],
    ['a missing required field', { name: 'Asha', email: 'a@b.test', age: 1 }, 'role'],
  ])('refuses %s and names the field', (_n, value, field) => {
    expect(names(refused(value))).toContain(field);
  });

  it('refuses an unknown field', () => {
    expect(names(refused({ ...good, isAdmin: true }))).toEqual(['isAdmin']);
  });

  it('refuses keys that name a type or code (prototype keys), even when written as own keys', () => {
    const hostile = JSON.parse('{"name":"a","email":"a@b.test","age":1,"role":"admin","__proto__":{"isAdmin":true}}');
    expect(refused(hostile).fields.length).toBeGreaterThan(0);
    expect(refused({ ...good, constructor: { prototype: {} } }).fields.length).toBeGreaterThan(0);
    expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
  });

  it('collects every broken field, not only the first', () => {
    const e = refused({ name: 5, email: 'x', age: -1, role: 'x' });
    expect(names(e)).toEqual(expect.arrayContaining(['name', 'email', 'age', 'role']));
  });

  it('refuses a body that is not a plain object (list, text, nothing, class instance)', () => {
    for (const bad of [[], 'text', null, undefined, new Date(), new Map()]) {
      expect(refused(bad).fields.length).toBeGreaterThan(0);
    }
  });

  it('refuses text with a line break or control character in a text field', () => {
    expect(names(refused({ ...good, name: 'a\r\nb' }))).toContain('name');
  });

  it('never repeats the value that was sent in the answer', () => {
    const e = refused({ ...good, email: 'SECRET-VALUE-12345' });
    expect(JSON.stringify(e.toBody('r'))).not.toContain('SECRET-VALUE');
  });

  it('turns query and path text into numbers where the rule says so, and still refuses bad ones', () => {
    expect(pipe.transform({ page: '3' }, meta('query'))).toEqual({ page: 3 });
    expect(names(refused({ page: '3; drop' }, meta('query')))).toContain('page');
    expect(names(refused({ page: '0' }, meta('query')))).toContain('page');
    expect(names(refused({ page: '1', sort: 'x' }, meta('query')))).toEqual(['sort']);
  });

  it('checks a single path value named by the decorator (@Param("id"))', () => {
    expect(pipe.transform('0b9a4b2e-7c1c-4f3b-8d52-0f2f6b6c1a11', meta('param', 'id'))).toBe('0b9a4b2e-7c1c-4f3b-8d52-0f2f6b6c1a11');
    expect(names(refused('1 OR 1=1', meta('param', 'id')))).toEqual(['id']);
  });

  it('refuses a request whose kind has no schema (closed by default) and a bad schema at construction', () => {
    expect(() => new StrictValidationPipe({}).transform({}, meta('body'))).toThrow(ValidationFailedException);
    expect(() => new StrictValidationPipe({ body: { s: { type: 'string' } as never } })).toThrow();
    expect(() => new StrictValidationPipe({ body: { n: { type: 'integer' } as never } })).toThrow();
  });

  it('does not touch a custom parameter that is not body, query or path', () => {
    expect(pipe.transform('x', { type: 'custom' } as never)).toBe('x');
  });

  it('is the standard 422', () => {
    expect(refused({}).status).toBe(422);
  });
});
