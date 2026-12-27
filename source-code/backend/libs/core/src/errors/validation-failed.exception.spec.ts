/**
 * @file    validation-failed.exception.spec.ts
 * @module  Core
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-07
 * @tc      TC-PLT01-002-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a refused request is the standard 422 with one fixed text and the names of the broken fields; it never repeats
 * the value that was sent, and a hostile field name cannot reach the body or the log as it is.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { ValidationFailedException } from './validation-failed.exception.js';

describe('ValidationFailedException', () => {
  it('is a BaseException with status 422 and code VALIDATION_FAILED', () => {
    const e = new ValidationFailedException([{ field: 'email', message: 'Not a valid e-mail address.' }]);
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(422);
    expect(e.code).toBe('VALIDATION_FAILED');
  });

  it('builds the standard body with a fixed message and the field names', () => {
    const body = new ValidationFailedException([
      { field: 'email', message: 'Not a valid e-mail address.' },
      { field: 'address.postcode', message: 'Too long.' },
    ]).toBody('req-12345678');
    expect(body).toEqual({
      code: 'VALIDATION_FAILED',
      message: ValidationFailedException.MESSAGE,
      requestId: 'req-12345678',
      fields: [
        { field: 'email', message: 'Not a valid e-mail address.' },
        { field: 'address.postcode', message: 'Too long.' },
      ],
    });
  });

  it('replaces a field name that holds anything but plain name characters, so a hostile name is not echoed', () => {
    const e = new ValidationFailedException([{ field: '<script>alert(1)</script>\r\nSet-Cookie: a=b', message: 'Unknown field.' }]);
    expect(e.fields[0]?.field).toBe(ValidationFailedException.UNKNOWN_NAME);
    expect(JSON.stringify(e.toBody('r'))).not.toMatch(/script|Set-Cookie/);
  });

  it('cuts a very long field name and a very long message', () => {
    const e = new ValidationFailedException([{ field: 'a'.repeat(500), message: 'm'.repeat(500) }]);
    expect(e.fields[0]?.field).toBe(ValidationFailedException.UNKNOWN_NAME);
    expect(e.fields[0]?.message.length).toBeLessThanOrEqual(ValidationFailedException.MAX_MESSAGE);
  });

  it('keeps at most 50 fields so one request cannot make a huge answer', () => {
    const many = Array.from({ length: 80 }, (_v, i) => ({ field: `f${i}`, message: 'Bad.' }));
    expect(new ValidationFailedException(many).fields).toHaveLength(ValidationFailedException.MAX_FIELDS);
  });

  it('does not change when the caller changes the list afterwards', () => {
    const list = [{ field: 'name', message: 'Required.' }];
    const e = new ValidationFailedException(list);
    list.push({ field: 'other', message: 'Required.' });
    expect(e.fields).toHaveLength(1);
  });
});
