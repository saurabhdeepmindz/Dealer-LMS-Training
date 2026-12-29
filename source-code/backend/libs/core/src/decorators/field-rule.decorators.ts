/**
 * @file    field-rule.decorators.ts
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
 * @since   2026-12-29
 *
 * In plain words: one field rule as class-validator checks, used both by the decorated DTO classes and by a plain rule
 * object. The messages and the order of the checks are those of the API. Lengths are counted as text.length (an emoji
 * counts as two), and the three formats are our own patterns, not the library's.
 * @fix DEF-PLT-003
 */
import { plainToInstance } from 'class-transformer';
import { IsArray, IsBoolean, IsIn, IsInt, IsString, Matches, Max, Min, ValidateBy, validateSync } from 'class-validator';
import { SafeHeaderValue } from '@libs/common';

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
  readonly fields: Schema | DtoClass;
}
export type FieldRule = StringRule | IntegerRule | BooleanRule | EnumRule | ArrayRule | ObjectRule;
export type Schema = Readonly<Record<string, FieldRule>>;
/** The schema of each kind of input of one route. A kind with no schema is refused (closed by default). */
const FORMATS: Readonly<Record<StringFormat, RegExp>> = {
  uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  email: /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/,
  date: /^\d{4}-\d{2}-\d{2}$/,
};

/** A class whose fields carry the rules; built only to be checked. */
export type DtoClass = new () => object;

export interface Shape {
  /** The rules by field name, in the order the fields are declared. */
  readonly schema: Schema;
  readonly type: DtoClass;
}

const RULES = new WeakMap<object, Record<string, FieldRule>>();
const SHAPES = new WeakMap<object, Shape>();
const text = new SafeHeaderValue();

/** A check of our own, as a class-validator check with a fixed message. */
const own = (name: string, message: string, ok: (value: unknown) => boolean): PropertyDecorator =>
  ValidateBy({ name, validator: { validate: (value: unknown) => ok(value), defaultMessage: () => message } });

const plainText = (rule: StringRule, value: string): boolean => {
  const plain = rule.multiline ? value.replace(/[\r\n\t]/g, ' ') : value;
  return text.clean(plain, plain.length) === plain;
};

const formatOk = (format: StringFormat, v: unknown): boolean => {
  if (typeof v !== 'string' || !FORMATS[format].test(v)) return false;
  if (format !== 'date') return true;
  const [y, m, d] = v.split('-').map(Number) as [number, number, number];
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
};

/** The checks of one rule, in the order in which the first failure is reported. */
function checks(rule: FieldRule): PropertyDecorator[] {
  switch (rule.type) {
    case 'string':
      return [
        IsString({ message: 'Must be text.' }),
        own('maxLength', 'Too long.', (v) => (v as string).length <= rule.max),
        own('minLength', 'Too short.', (v) => (v as string).length >= (rule.min ?? 0)),
        own('plainText', 'Contains characters that are not allowed.', (v) => plainText(rule, v as string)),
        ...(rule.pattern ? [Matches(rule.pattern, { message: 'Wrong format.' })] : []),
        ...(rule.format ? [own('format', 'Wrong format.', (v) => formatOk(rule.format as StringFormat, v))] : []),
      ];
    case 'integer':
      return [
        IsInt({ message: 'Must be a whole number.' }),
        own('safeInteger', 'Must be a whole number.', (v) => Number.isSafeInteger(v)),
        Min(rule.min, { message: 'Too small.' }),
        Max(rule.max, { message: 'Too large.' }),
      ];
    case 'boolean': return [IsBoolean({ message: 'Must be true or false.' })];
    case 'enum': return [IsIn(rule.values as string[], { message: 'Not an allowed value.' })];
    case 'array': return [IsArray({ message: 'Must be a list.' }), own('maxSize', 'Too many items.', (v) => (v as unknown[]).length <= rule.max)];
    case 'object': return []; // checked field by field by the pipe, on the object as it arrived
  }
}

/** Declares the rule of one field of a DTO class. */
export function Field(rule: FieldRule): PropertyDecorator {
  return (target, name) => {
    const rules = RULES.get(target) ?? {};
    rules[String(name)] = rule;
    RULES.set(target, rules);
    for (const check of checks(rule)) check(target, name);
  };
}

/** The rules and the checkable class of a DTO class, a rule object or a list (its items, under the name `item`). */
export function shapeOf(source: Schema | DtoClass | ArrayRule): Shape {
  const known = SHAPES.get(source);
  if (known) return known;
  let shape: Shape;
  if (typeof source === 'function') {
    shape = { schema: RULES.get(source.prototype as object) ?? {}, type: source };
  } else {
    const schema = (source as ArrayRule).type === 'array' && typeof (source as ArrayRule).max === 'number' ? { item: (source as ArrayRule).items } : (source as Schema);
    const Made = class {};
    for (const [name, rule] of Object.entries(schema)) Field(rule)(Made.prototype, name);
    shape = { schema, type: Made };
  }
  SHAPES.set(source, shape);
  return shape;
}

/**
 * The message of the first check the value fails, or undefined. The class is given scalars only: an object, or what is
 * inside a list, never reaches class-transformer, so nothing the caller named can steer it.
 */
export function checkValue(type: DtoClass, name: string, value: unknown): string | undefined {
  let seen: unknown = value;
  if (Array.isArray(value)) seen = new Array<null>(value.length).fill(null);
  else if (typeof value === 'object') seen = null;
  const instance = plainToInstance(type, { [name]: seen });
  const error = validateSync(instance, { stopAtFirstError: true }).find((e) => e.property === name);
  return error ? Object.values(error.constraints ?? {})[0] : undefined;
}
