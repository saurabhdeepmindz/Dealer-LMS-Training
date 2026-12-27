/**
 * @file    plain-data-reader.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/plain-data-reader.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-04
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PlainDataReader: parse. Input: only well-formed data, hostile text stays text. In plain words: Use to read a file, message or queue job body: a schema and plain data only.
 */

import type { FieldIssue } from '@libs/common';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';
import { StrictValidationPipe } from '../pipes/strict-validation.pipe.js';
import type { Schema } from '../pipes/strict-validation.pipe.js';

export type PlainFormat = 'json' | 'csv' | 'cells';

export interface PlainReadOptions {
  /** Longest text accepted (characters). Default 1,000,000. */
  readonly maxLength?: number;
  /** Most data rows accepted for csv and cells. Default 10,000. */
  readonly maxRows?: number;
}

/** Keys that name a type, a class or code: refused anywhere in the input. */
const TYPE_KEYS = new Set(['__proto__', 'constructor', 'prototype', '$type', '@type', '__type', '$class', '@class', '_class']);
const MAX_DEPTH = 20;
const MAX_ISSUES = 50;

/**
 * PlainDataReader: parse. Input: only well-formed data, hostile text stays text.
 * In plain words: Use to read a file, message or queue job body: a schema and plain data only.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-04
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-04
 * @contract none
 * @ac       AC-US-PLT01-002-06
 * @owasp A08 AC-SEC-PLT-53
 * @dependencies none (framework only)
 */
export class PlainDataReader {
  /**
   * PlainDataReader.parse: Only plain data formats with a schema read back into objects
   * In plain words: reads JSON, comma-separated text or spreadsheet cells as text and checks every row against the schema; a key that
   * names a type or code, an unknown format, an object in a cell or a field outside the schema is refused with the standard 422.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-04
   * @contract none
   * @ac       AC-US-PLT01-002-06
   */
  parse(input: unknown, format: PlainFormat, schema: Schema, options: PlainReadOptions = {}): unknown {
    if (format === 'json') return this.json(input, schema, options);
    if (format === 'csv') return this.rows(PlainDataReader.csvRows(input, options), schema, options);
    if (format === 'cells') return this.rows(PlainDataReader.cellRows(input), schema, options);
    throw PlainDataReader.refuse('format', 'Not a plain data format.');
  }

  private json(input: unknown, schema: Schema, options: PlainReadOptions): unknown {
    const text = PlainDataReader.text(input, options);
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      throw PlainDataReader.refuse('input', 'Not valid JSON.');
    }
    PlainDataReader.scan(data, 0);
    return new StrictValidationPipe({ body: schema }).transform(data, { type: 'body' });
  }

  private rows(table: string[][], schema: Schema, options: PlainReadOptions): unknown[] {
    const header = table[0];
    if (!header || header.length === 0) throw PlainDataReader.refuse('input', 'The header row is missing.');
    const issues: FieldIssue[] = [];
    for (const h of header) {
      if (TYPE_KEYS.has(h) || !Object.hasOwn(schema, h)) issues.push({ field: h, message: 'Unknown column.' });
    }
    if (new Set(header).size !== header.length) issues.push({ field: 'input', message: 'A column is repeated.' });
    if (issues.length > 0) throw new ValidationFailedException(issues);
    const body = table.slice(1);
    if (body.length > (options.maxRows ?? 10_000)) throw PlainDataReader.refuse('input', 'Too many rows.');
    const pipe = new StrictValidationPipe({ query: schema });
    const out = body.map((cells, i) => PlainDataReader.row(pipe, header, cells, i, issues));
    if (issues.length > 0) throw new ValidationFailedException(issues);
    return out;
  }

  private static row(pipe: StrictValidationPipe, header: string[], cells: string[], i: number, issues: FieldIssue[]): unknown {
    const obj: Record<string, unknown> = {};
    header.forEach((h, c) => {
      if (cells[c] !== undefined && cells[c] !== '') obj[h] = cells[c];
    });
    try {
      return pipe.transform(obj, { type: 'query' });
    } catch (e) {
      if (!(e instanceof ValidationFailedException)) throw e;
      for (const f of e.fields) if (issues.length < MAX_ISSUES) issues.push({ field: `rows[${i}].${f.field}`, message: f.message });
      return undefined;
    }
  }

  private static text(input: unknown, options: PlainReadOptions): string {
    if (typeof input !== 'string') throw PlainDataReader.refuse('input', 'Must be text.');
    if (input.length > (options.maxLength ?? 1_000_000)) throw PlainDataReader.refuse('input', 'Too long.');
    return input;
  }

  private static scan(value: unknown, depth: number): void {
    if (depth > MAX_DEPTH) throw PlainDataReader.refuse('input', 'Nested too deep.');
    if (Array.isArray(value)) return value.forEach((v) => PlainDataReader.scan(v, depth + 1));
    if (typeof value !== 'object' || value === null) return;
    for (const [k, v] of Object.entries(value)) {
      if (TYPE_KEYS.has(k)) throw PlainDataReader.refuse('input', 'A key is not allowed.');
      PlainDataReader.scan(v, depth + 1);
    }
  }

  private static cellRows(input: unknown): string[][] {
    if (!Array.isArray(input)) throw PlainDataReader.refuse('input', 'Must be a list of rows.');
    return input.map((row) => {
      if (!Array.isArray(row)) throw PlainDataReader.refuse('input', 'Must be a list of rows.');
      return row.map((cell) => PlainDataReader.cell(cell));
    });
  }

  private static cell(cell: unknown): string {
    if (typeof cell === 'string') return cell;
    if ((typeof cell === 'number' && Number.isFinite(cell)) || typeof cell === 'boolean') return String(cell);
    throw PlainDataReader.refuse('input', 'A cell must hold text, a number or true or false.');
  }

  private static csvRows(input: unknown, options: PlainReadOptions): string[][] {
    const text = PlainDataReader.text(input, options);
    const rows: string[][] = [];
    let row: string[] = [];
    let field = '';
    let quoted = false;
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i] as string;
      if (quoted) {
        if (ch === '"' && text[i + 1] === '"') { field += '"'; i += 1; } else if (ch === '"') quoted = false; else field += ch;
      } else if (ch === '"' && field === '') quoted = true;
      else if (ch === ',') { row.push(field); field = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i += 1;
        row.push(field); field = '';
        if (row.length > 1 || row[0] !== '') rows.push(row);
        row = [];
      } else field += ch;
    }
    if (quoted) throw PlainDataReader.refuse('input', 'A quote is not closed.');
    row.push(field);
    if (row.length > 1 || row[0] !== '') rows.push(row);
    return rows;
  }

  private static refuse(field: string, message: string): ValidationFailedException {
    return new ValidationFailedException([{ field, message }]);
  }
}
