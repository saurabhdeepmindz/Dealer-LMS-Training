/**
 * @file    strict-validation.pipe.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/pipes/strict-validation.pipe.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-01
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * StrictValidationPipe: transform. Input: only well-formed data, hostile text stays text. In plain words: Used globally; an epic only declares the schema of its DTO (field rules from the contract).
 */

import type { ArgumentMetadata, PipeTransform } from '@nestjs/common';
import { SafeHeaderValue } from '@libs/common';
import type { FieldIssue } from '@libs/common';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';

interface RuleBase {
  readonly optional?: boolean;
}
export type StringFormat = 'uuid' | 'email' | 'date';
export interface StringRule extends RuleBase {
  readonly type: 'string';
  readonly max: number;
  readonly min?: number;
  readonly pattern?: RegExp;
  readonly format?: StringFormat;
  readonly multiline?: boolean;
}
export interface IntegerRule extends RuleBase {
  readonly type: 'integer';
  readonly min: number;
  readonly max: number;
}
export interface BooleanRule extends RuleBase {
  readonly type: 'boolean';
}
export interface EnumRule extends RuleBase {
  readonly type: 'enum';
  readonly values: readonly string[];
}
export interface ArrayRule extends RuleBase {
  readonly type: 'array';
  readonly max: number;
  readonly items: FieldRule;
}
export interface ObjectRule extends RuleBase {
  readonly type: 'object';
  readonly fields: Schema;
}
export type FieldRule = StringRule | IntegerRule | BooleanRule | EnumRule | ArrayRule | ObjectRule;
export type Schema = Readonly<Record<string, FieldRule>>;
/** The schema of each kind of input of one route. A kind with no schema is refused (closed by default). */
export interface PipeSchemas {
  readonly body?: Schema;
  readonly query?: Schema;
  readonly param?: Schema;
}

const FORMATS: Readonly<Record<StringFormat, RegExp>> = {
  uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  email: /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/,
  date: /^\d{4}-\d{2}-\d{2}$/,
};
const FORBIDDEN_NAMES = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_DEPTH = 4;
const NAME = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;

/**
 * StrictValidationPipe: transform. Input: only well-formed data, hostile text stays text.
 * In plain words: Used globally; an epic only declares the schema of its DTO (field rules from the contract).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-01
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-01
 * @contract none
 * @ac       AC-US-PLT01-002-01
 * @owasp A03 AC-SEC-PLT-13
 * @dependencies SafeHeaderValue.clean
 */
export class StrictValidationPipe implements PipeTransform {
  private readonly text = new SafeHeaderValue();

  constructor(private readonly schemas: PipeSchemas) {
    for (const s of [schemas.body, schemas.query, schemas.param]) if (s) StrictValidationPipe.assertSchema(s, 0);
  }

  /**
   * StrictValidationPipe.transform: Wrong type, length, format or range refused naming the field; nothing saved
   * In plain words: checks the body, query or path against the schema of the route and returns a clean copy, or refuses with the
   * standard 422 naming every broken field.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-01
   * @contract none
   * @ac       AC-US-PLT01-002-01
   */
  transform(value: unknown, metadata: ArgumentMetadata): unknown {
    if (metadata.type === 'custom') return value;
    const schema = this.schemas[metadata.type];
    if (!schema) throw new ValidationFailedException([{ field: metadata.type, message: 'Not accepted here.' }]);
    const issues: FieldIssue[] = [];
    const coerce = metadata.type !== 'body';
    const rule = metadata.data ? schema[metadata.data] : undefined;
    let out: unknown;
    if (metadata.data) out = rule ? this.check(rule, value, metadata.data, coerce, issues) : issues.push({ field: metadata.data, message: 'Unknown field.' });
    else out = this.object(schema, value, '', coerce, issues);
    if (issues.length > 0) throw new ValidationFailedException(issues);
    return out;
  }

  private check(rule: FieldRule, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): unknown {
    const before = issues.length;
    const out = this.checkType(rule, value, path, coerce, issues);
    return issues.length > before ? undefined : out;
  }

  private checkType(rule: FieldRule, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): unknown {
    switch (rule.type) {
      case 'string': return this.string(rule, value, path, issues);
      case 'integer': return this.integer(rule, value, path, coerce, issues);
      case 'boolean': return this.boolean(value, path, coerce, issues);
      case 'enum': return typeof value === 'string' && rule.values.includes(value) ? value : StrictValidationPipe.bad(issues, path, 'Not an allowed value.');
      case 'array': return this.array(rule, value, path, coerce, issues);
      case 'object': return this.object(rule.fields, value, path, coerce, issues);
    }
  }

  private object(schema: Schema, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): Record<string, unknown> | undefined {
    if (!StrictValidationPipe.isPlain(value)) return StrictValidationPipe.bad(issues, path || 'body', 'Must be an object.') as undefined;
    const input = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    const p = path ? `${path}.` : '';
    for (const key of Object.keys(input)) {
      if (!Object.hasOwn(schema, key)) issues.push({ field: `${p}${key}`, message: 'Unknown field.' });
    }
    for (const [name, rule] of Object.entries(schema)) {
      const v = input[name];
      if (v === undefined) {
        if (!rule.optional) issues.push({ field: `${p}${name}`, message: 'Required.' });
        continue;
      }
      const checked = this.check(rule, v, `${p}${name}`, coerce, issues);
      if (checked !== undefined) out[name] = checked;
    }
    return out;
  }

  private string(rule: StringRule, value: unknown, path: string, issues: FieldIssue[]): string | undefined {
    if (typeof value !== 'string') return StrictValidationPipe.bad(issues, path, 'Must be text.') as undefined;
    if (value.length > rule.max) return StrictValidationPipe.bad(issues, path, 'Too long.') as undefined;
    if (value.length < (rule.min ?? 0)) return StrictValidationPipe.bad(issues, path, 'Too short.') as undefined;
    const plain = rule.multiline ? value.replace(/[\r\n\t]/g, ' ') : value;
    if (this.text.clean(plain, plain.length) !== plain) return StrictValidationPipe.bad(issues, path, 'Contains characters that are not allowed.') as undefined;
    const wrong = (rule.pattern && !rule.pattern.test(value)) || (rule.format && !StrictValidationPipe.formatOk(rule.format, value));
    return wrong ? (StrictValidationPipe.bad(issues, path, 'Wrong format.') as undefined) : value;
  }

  private integer(rule: IntegerRule, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): number | undefined {
    const n = coerce && typeof value === 'string' && /^-?\d{1,15}$/.test(value) ? Number(value) : value;
    if (typeof n !== 'number' || !Number.isSafeInteger(n)) return StrictValidationPipe.bad(issues, path, 'Must be a whole number.') as undefined;
    if (n < rule.min) return StrictValidationPipe.bad(issues, path, 'Too small.') as undefined;
    return n > rule.max ? (StrictValidationPipe.bad(issues, path, 'Too large.') as undefined) : n;
  }

  private boolean(value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): boolean | undefined {
    if (typeof value === 'boolean') return value;
    if (coerce && (value === 'true' || value === 'false')) return value === 'true';
    return StrictValidationPipe.bad(issues, path, 'Must be true or false.') as undefined;
  }

  private array(rule: ArrayRule, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): unknown[] | undefined {
    if (!Array.isArray(value)) return StrictValidationPipe.bad(issues, path, 'Must be a list.') as undefined;
    if (value.length > rule.max) return StrictValidationPipe.bad(issues, path, 'Too many items.') as undefined;
    const before = issues.length;
    const out = value.map((item, i) => this.check(rule.items, item, `${path}[${i}]`, coerce, issues));
    return issues.length > before ? undefined : out;
  }

  private static bad(issues: FieldIssue[], field: string, message: string): undefined {
    issues.push({ field, message });
    return undefined;
  }

  private static isPlain(v: unknown): boolean {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
    const proto = Object.getPrototypeOf(v);
    return proto === Object.prototype || proto === null;
  }

  private static formatOk(format: StringFormat, v: string): boolean {
    if (!FORMATS[format].test(v)) return false;
    if (format !== 'date') return true;
    const [y, m, d] = v.split('-').map(Number) as [number, number, number];
    const t = new Date(Date.UTC(y, m - 1, d));
    return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  private static assertSchema(schema: Schema, depth: number): void {
    if (depth > MAX_DEPTH) throw new Error('StrictValidationPipe: schema is nested too deep');
    for (const [name, rule] of Object.entries(schema)) {
      if (!NAME.test(name) || FORBIDDEN_NAMES.has(name)) throw new Error(`StrictValidationPipe: "${name}" is not an allowed field name`);
      StrictValidationPipe.assertRule(rule, depth);
    }
  }

  private static assertRule(rule: FieldRule, depth: number): void {
    const whole = (n: unknown): boolean => typeof n === 'number' && Number.isSafeInteger(n);
    if (rule.type === 'string' && !(whole(rule.max) && rule.max > 0)) throw new Error('StrictValidationPipe: a text field needs a maximum length');
    if (rule.type === 'integer' && !(whole(rule.min) && whole(rule.max))) throw new Error('StrictValidationPipe: a number field needs a minimum and a maximum');
    if (rule.type === 'enum' && rule.values.length === 0) throw new Error('StrictValidationPipe: an enum needs values');
    if (rule.type === 'array') {
      if (!(whole(rule.max) && rule.max > 0)) throw new Error('StrictValidationPipe: a list needs a maximum length');
      StrictValidationPipe.assertRule(rule.items, depth + 1);
    }
    if (rule.type === 'object') StrictValidationPipe.assertSchema(rule.fields, depth + 1);
  }
}
