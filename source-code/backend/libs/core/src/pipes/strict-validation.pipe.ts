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
import type { FieldIssue } from '@libs/common';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';
import { checkValue, shapeOf } from '../decorators/field-rule.decorators.js';
import type { ArrayRule, DtoClass, FieldRule, Schema, Shape, StringFormat } from '../decorators/field-rule.decorators.js';

export type { ArrayRule, BooleanRule, DtoClass, EnumRule, FieldRule, IntegerRule, ObjectRule, Schema, StringFormat, StringRule } from '../decorators/field-rule.decorators.js';

/** What one place of a request may hold: the rules by field, or a class whose fields carry them. */
export type SchemaSource = Schema | DtoClass;

export interface PipeSchemas {
  readonly body?: SchemaSource;
  readonly query?: SchemaSource;
  readonly param?: SchemaSource;
}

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
  private readonly shapes: Partial<Record<'body' | 'query' | 'param', Shape>> = {};

  constructor(schemas: PipeSchemas) {
    for (const place of ['body', 'query', 'param'] as const) {
      const source = schemas[place];
      if (!source) continue;
      const shape = shapeOf(source);
      StrictValidationPipe.assertSchema(shape.schema, 0);
      this.shapes[place] = shape;
    }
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
    const shape = this.shapes[metadata.type];
    if (!shape) throw new ValidationFailedException([{ field: metadata.type, message: 'Not accepted here.' }]);
    const issues: FieldIssue[] = [];
    const coerce = metadata.type !== 'body';
    const rule = metadata.data ? shape.schema[metadata.data] : undefined;
    let out: unknown;
    if (metadata.data) out = rule ? this.check(shape, metadata.data, rule, value, metadata.data, coerce, issues) : issues.push({ field: metadata.data, message: 'Unknown field.' });
    else out = this.object(shape, value, '', coerce, issues);
    if (issues.length > 0) throw new ValidationFailedException(issues);
    return out;
  }

  /** The checked value, or undefined when this field (or anything inside it) was refused. */
  private check(shape: Shape, name: string, rule: FieldRule, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): unknown {
    if (rule.type === 'object') {
      const before = issues.length;
      const out = this.object(shapeOf(rule.fields), value, path, coerce, issues);
      return issues.length > before ? undefined : out;
    }
    const given = coerce ? StrictValidationPipe.fromText(rule, value) : value;
    const wrong = checkValue(shape.type, name, given);
    if (wrong !== undefined) return StrictValidationPipe.bad(issues, path, wrong);
    return rule.type === 'array' ? this.items(rule, given as unknown[], path, coerce, issues) : given;
  }

  // Unknown names are looked for on the object as it arrived, before anything copies it: a copy can drop __proto__.
  private object(shape: Shape, value: unknown, path: string, coerce: boolean, issues: FieldIssue[]): Record<string, unknown> | undefined {
    if (!StrictValidationPipe.isPlain(value)) return StrictValidationPipe.bad(issues, path || 'body', 'Must be an object.') as undefined;
    const input = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    const p = path ? `${path}.` : '';
    for (const key of Object.keys(input)) {
      if (!Object.hasOwn(shape.schema, key)) issues.push({ field: `${p}${key}`, message: 'Unknown field.' });
    }
    for (const [name, rule] of Object.entries(shape.schema)) {
      const v = input[name];
      if (v === undefined) {
        if (!rule.optional) issues.push({ field: `${p}${name}`, message: 'Required.' });
        continue;
      }
      const checked = this.check(shape, name, rule, v, `${p}${name}`, coerce, issues);
      if (checked !== undefined) out[name] = checked;
    }
    return out;
  }

  private items(rule: ArrayRule, value: unknown[], path: string, coerce: boolean, issues: FieldIssue[]): unknown[] | undefined {
    const before = issues.length;
    const shape = shapeOf(rule);
    const out = value.map((item, i) => this.check(shape, 'item', rule.items, item, `${path}[${i}]`, coerce, issues));
    return issues.length > before ? undefined : out;
  }

  // In a query string or a path every value is text: a whole number and true or false are read from it.
  private static fromText(rule: FieldRule, value: unknown): unknown {
    if (rule.type === 'integer' && typeof value === 'string' && /^-?\d{1,15}$/.test(value)) return Number(value);
    if (rule.type === 'boolean' && (value === 'true' || value === 'false')) return value === 'true';
    return value;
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
    if (rule.type === 'object') StrictValidationPipe.assertSchema(shapeOf(rule.fields).schema, depth + 1);
  }
}
