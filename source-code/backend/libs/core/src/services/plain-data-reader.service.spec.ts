/**
 * @file    plain-data-reader.service.spec.ts
 * @module  Core
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-04
 * @tc      TC-PLT01-002-S06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: data that is turned back into objects (a file, a message, a queue job) is read only as plain JSON, comma-separated
 * text or spreadsheet cells as text, always against a schema; a key that names a type or code, an unknown format or a cell that
 * holds a formula object is refused.
 */
import { describe, expect, it } from 'vitest';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';
import { PlainDataReader } from './plain-data-reader.service.js';

const schema = { name: { type: 'string', max: 20, min: 1 }, qty: { type: 'integer', min: 0, max: 99 } } as const;
const reader = new PlainDataReader();
const fieldsOf = (fn: () => unknown): string[] => {
  try {
    fn();
  } catch (e) {
    expect(e).toBeInstanceOf(ValidationFailedException);
    return (e as ValidationFailedException).fields.map((f) => f.field);
  }
  throw new Error('was not refused');
};

describe('PlainDataReader', () => {
  it('reads plain JSON against the schema', () => {
    expect(reader.parse('{"name":"Asha","qty":3}', 'json', schema)).toEqual({ name: 'Asha', qty: 3 });
  });

  it('reads comma-separated text with a header row, quoted values and turns numbers from text', () => {
    const csv = 'name,qty\r\n"Asha, K",3\r\nRavi,"7"\r\n';
    expect(reader.parse(csv, 'csv', schema)).toEqual([{ name: 'Asha, K', qty: 3 }, { name: 'Ravi', qty: 7 }]);
  });

  it('reads spreadsheet cells given as text or numbers', () => {
    const rows = [['name', 'qty'], ['Asha', 3], ['Ravi', '7']];
    expect(reader.parse(rows, 'cells', schema)).toEqual([{ name: 'Asha', qty: 3 }, { name: 'Ravi', qty: 7 }]);
  });

  it.each(['__proto__', 'constructor', 'prototype', '$type', '@type', '__type', '$class', '@class', '_class'])(
    'refuses the key %s anywhere in JSON, even inside a nested value',
    (key) => {
      const nested = `{"name":"a","qty":1,"extra":{"deep":[{"${key}":"x"}]}}`;
      expect(() => reader.parse(nested, 'json', schema)).toThrow(ValidationFailedException);
      expect(() => reader.parse(`{"${key}":{"admin":true},"name":"a","qty":1}`, 'json', schema)).toThrow(ValidationFailedException);
    },
  );

  it('does not pollute the base object when the input names a prototype', () => {
    expect(() => reader.parse('{"__proto__":{"polluted":true},"name":"a","qty":1}', 'json', schema)).toThrow();
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });

  it('refuses an unknown field, a wrong type and a value out of range, naming the row', () => {
    expect(fieldsOf(() => reader.parse('name,qty\nAsha,3\nRavi,500\n', 'csv', schema))).toEqual(['rows[1].qty']);
    expect(fieldsOf(() => reader.parse('name,qty,role\nAsha,3,admin\n', 'csv', schema))).toContain('role');
    expect(fieldsOf(() => reader.parse('{"name":5,"qty":1}', 'json', schema))).toEqual(['name']);
  });

  it('refuses a header that is not in the schema or is missing', () => {
    expect(() => reader.parse('name\nAsha\n', 'csv', schema)).toThrow(ValidationFailedException);
    expect(() => reader.parse('', 'csv', schema)).toThrow(ValidationFailedException);
  });

  it('refuses a formula object, a date object or a list in a cell', () => {
    for (const cell of [{ formula: 'A1+1' }, new Date(), ['x'], null, undefined, () => 1]) {
      expect(() => reader.parse([['name', 'qty'], [cell, 1]], 'cells', schema)).toThrow(ValidationFailedException);
    }
  });

  it('refuses a format that is not JSON, csv or cells (YAML, XML, a serialised object, anything else)', () => {
    for (const f of ['yaml', 'xml', 'pickle', 'binary', '', 'JSON']) {
      expect(() => reader.parse('a: 1', f as never, schema)).toThrow(ValidationFailedException);
    }
  });

  it('refuses JSON that is broken, too large or nested too deep', () => {
    expect(() => reader.parse('{"name":', 'json', schema)).toThrow(ValidationFailedException);
    expect(() => reader.parse(`{"name":"${'a'.repeat(200)}","qty":1}`, 'json', schema, { maxLength: 100 })).toThrow(ValidationFailedException);
    expect(() => reader.parse(`${'['.repeat(60)}${']'.repeat(60)}`, 'json', schema)).toThrow(ValidationFailedException);
  });

  it('refuses more rows than allowed', () => {
    const csv = `name,qty\n${'a,1\n'.repeat(5)}`;
    expect(() => reader.parse(csv, 'csv', schema, { maxRows: 3 })).toThrow(ValidationFailedException);
  });

  it('refuses input that is not text where text is required', () => {
    expect(() => reader.parse(5 as never, 'json', schema)).toThrow(ValidationFailedException);
    expect(() => reader.parse({ name: 'a' } as never, 'csv', schema)).toThrow(ValidationFailedException);
    expect(() => reader.parse('x' as never, 'cells', schema)).toThrow(ValidationFailedException);
  });

  it('does not repeat the data in the refusal', () => {
    try {
      reader.parse('{"name":"SECRET-DATA-777","qty":"x"}', 'json', schema);
    } catch (e) {
      expect(JSON.stringify((e as ValidationFailedException).toBody('r'))).not.toContain('SECRET-DATA');
    }
  });
});
