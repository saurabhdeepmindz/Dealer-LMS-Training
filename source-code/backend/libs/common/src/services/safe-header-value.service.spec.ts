/**
 * @file    safe-header-value.service.spec.ts
 * @module  Common
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-03
 * @tc      TC-PLT01-002-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a value that goes to a response header, a log line or an e-mail header loses its line breaks and other control
 * characters, so it cannot add a header, a log entry or an e-mail recipient.
 */
import { describe, expect, it } from 'vitest';
import { SafeHeaderValue } from './safe-header-value.service.js';

const safe = new SafeHeaderValue();

describe('SafeHeaderValue', () => {
  it('leaves a plain value unchanged', () => {
    expect(safe.clean('Annual report 2026.pdf')).toBe('Annual report 2026.pdf');
  });

  it.each([
    ['carriage return and line feed', 'a\r\nSet-Cookie: x=1', 'aSet-Cookie: x=1'],
    ['line feed only', 'a\nBcc: x@y.test', 'aBcc: x@y.test'],
    ['carriage return only', 'a\rb', 'ab'],
    ['unicode line separator', 'a\u2028b', 'ab'],
    ['unicode paragraph separator', 'a\u2029b', 'ab'],
    ['next line (U+0085)', 'a\u0085b', 'ab'],
    ['vertical tab and form feed', 'a\u000b\u000cb', 'ab'],
    ['null byte', 'a\u0000b', 'ab'],
    ['delete and escape characters', 'a\u007f\u001bb', 'ab'],
  ])('removes %s', (_name, input, expected) => {
    expect(safe.clean(input)).toBe(expected);
  });

  it('leaves no line break in the output whatever the input', () => {
    const nasty = 'x\r\n\r\n<html>\u2028\u2029\n\r\u0085y';
    expect(safe.clean(nasty)).not.toMatch(/[\r\n\u2028\u2029\u0085]/);
  });

  it('keeps ordinary non-Latin letters and a tab becomes a space', () => {
    expect(safe.clean('नमस्ते\tfriend')).toBe('नमस्ते friend');
  });

  it('cuts the value at the length given (default 2000)', () => {
    expect(safe.clean('a'.repeat(5000))).toHaveLength(2000);
    expect(safe.clean('abcdef', 3)).toBe('abc');
  });

  it('turns nothing, an object or a list into an empty text, and a number into its digits', () => {
    expect(safe.clean(undefined)).toBe('');
    expect(safe.clean(null)).toBe('');
    expect(safe.clean({ a: 1 })).toBe('');
    expect(safe.clean(['a\nb'])).toBe('');
    expect(safe.clean(42)).toBe('42');
  });

  it('cleans every value of a list', () => {
    expect(safe.cleanAll(['a\nb', 'c\rd'])).toEqual(['ab', 'cd']);
  });

  it('an address list for an e-mail header cannot gain a recipient through a line break', () => {
    const to = safe.clean('customer@example.test\r\nBcc: attacker@example.test');
    expect(to.split(/\r?\n/)).toHaveLength(1);
  });
});
