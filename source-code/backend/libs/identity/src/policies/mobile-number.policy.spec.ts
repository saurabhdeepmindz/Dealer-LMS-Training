/**
 * @file    mobile-number.policy.spec.ts
 * @module  Identity
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: each rule of the mobile number at its limit, one below and one above, and every refusal is the standard 422 naming the field.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { MobileNumberPolicy } from './mobile-number.policy.js';

const policy = new MobileNumberPolicy();
const refused = (raw: unknown, field?: string): BaseException => {
  try {
    policy.normalize(raw, field);
  } catch (e) {
    return e as BaseException;
  }
  throw new Error('not refused');
};

describe('MobileNumberPolicy.normalize', () => {
  it('gives ten digits for ten digits, with or without a plus', () => {
    expect(policy.normalize('9876543210')).toBe('9876543210');
    expect(policy.normalize('+9876543210')).toBe('9876543210');
  });

  it('removes a leading 91 or +91 so that ten digits are left', () => {
    expect(policy.normalize('919876543210')).toBe('9876543210');
    expect(policy.normalize('+919876543210')).toBe('9876543210');
  });

  it('keeps a ten digit number that happens to start with 91', () => {
    expect(policy.normalize('9123456789')).toBe('9123456789');
  });

  it('refuses nine digits (one below), eleven and thirteen digits without a country code that fits, and fourteen (one above)', () => {
    for (const bad of ['987654321', '98765432101', '9876543210123', '98765432101234', '+98765432101', '+9876543210123']) expect(refused(bad).status).toBe(422);
  });

  it('refuses a twelve digit number that does not start with 91', () => {
    expect(refused('449876543210').status).toBe(422);
  });

  it('refuses letters, spaces, dashes, a plus in the middle, a second plus, empty text and a value that is not text', () => {
    for (const bad of ['98765 43210', '98765-43210', '98765abcde', '98765+43210', '++9876543210', '', ' 9876543210', '9876543210\n', '<script>1</script>', "9876543210'; drop table customer;--"]) expect(refused(bad).status).toBe(422);
    for (const bad of [undefined, null, 9876543210, {}, ['9876543210']]) expect(refused(bad).status).toBe(422);
  });

  it('names the field in the standard 422, and never repeats the number back', () => {
    const e = refused('12345', 'mobile');
    expect([e.code, e.status]).toEqual(['VALIDATION_FAILED', 422]);
    expect(e.fields).toEqual([{ field: 'mobile', message: 'Not a valid mobile number.' }]);
    expect(JSON.stringify(e.fields)).not.toContain('12345');
    expect(refused('1', 'phone').fields?.[0]?.field).toBe('phone');
  });
});
