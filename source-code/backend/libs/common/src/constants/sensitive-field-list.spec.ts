/**
 * @file    sensitive-field-list.spec.ts
 * @module  Common
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-13
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the list holds the names of this epic, once, in lower case, cannot be changed, is part of the platform list, and the log masker and the response mapper leave these names out.
 */
import { describe, expect, it } from 'vitest';
import { LogMasker } from '../services/log-masker.service.js';
import { CustomerSensitiveFields } from './sensitive-field-list.js';
import { SensitiveFieldList } from './sensitive-fields.constant.js';

describe('CustomerSensitiveFields', () => {
  it('names the details this epic handles', () => {
    for (const name of ['mobile', 'registrationid', 'handle', 'dealertoken']) expect(CustomerSensitiveFields, name).toContain(name);
  });

  it('does not add name or code: a plain name stays visible by the platform rule and code is the key of every standard error body', () => {
    expect(SensitiveFieldList).not.toContain('name');
    expect(SensitiveFieldList).not.toContain('code');
    expect(new LogMasker().mask({ code: 'VALIDATION_FAILED', name: 'Asha' })).toEqual({ code: 'VALIDATION_FAILED', name: 'Asha' });
  });

  it('holds lower-case letters only, each once, and cannot be changed', () => {
    expect(CustomerSensitiveFields.every((n) => /^[a-z]+$/.test(n))).toBe(true);
    expect(new Set(CustomerSensitiveFields).size).toBe(CustomerSensitiveFields.length);
    expect(Object.isFrozen(CustomerSensitiveFields)).toBe(true);
    expect(() => (CustomerSensitiveFields as unknown as string[]).push('x')).toThrow();
  });

  it('is part of the platform list, which keeps its earlier names and holds no name twice', () => {
    for (const name of CustomerSensitiveFields) expect(SensitiveFieldList).toContain(name);
    for (const name of ['password', 'otp', 'token', 'mobilenumber', 'phone']) expect(SensitiveFieldList).toContain(name);
    expect(new Set(SensitiveFieldList).size).toBe(SensitiveFieldList.length);
  });

  it('makes the log masker hide the values of these names, in objects, in lines and in error text', () => {
    const masker = new LogMasker();
    const out = masker.mask({ mobile: '9876543210', registrationId: 'a.b.c', handle: 'h', dealerToken: 'tok', otp: '123456', language: 'en' }) as Record<string, string>;
    expect(out).toEqual({ mobile: '***', registrationId: '***', handle: '***', dealerToken: '***', otp: '***', language: 'en' });
    const line = masker.maskLine('register failed mobile=9876543210 dealerToken=abc.def otp: 123456');
    expect(line).not.toMatch(/9876543210|abc\.def|123456/);
  });
});
