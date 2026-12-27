/**
 * @file    sensitive-fields.constant.spec.ts
 * @module  Common
 * @story   US-PLT01-011
 * @subtask ST-PLT01-011-BE-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the list of field names that must never appear in a response or a log line.
 */
import { describe, expect, it } from 'vitest';
import { SensitiveFieldList } from './sensitive-fields.constant.js';

describe('SensitiveFieldList', () => {
  /**
   * @tc TC-PLT01-011-S01
   * @ac AC-US-PLT01-011-01
   * @owasp A09 AC-SEC-PLT-10 (masked or omitted sensitive fields)
   * Given the list, when it is read, then it names the secrets and personal values of the platform.
   */
  it('TC-PLT01-011-S01 names the secrets and personal values the platform handles', () => {
    for (const name of [
      'password', 'newpassword', 'oldpassword', 'passwordhash', 'otp', 'onetimecode',
      'token', 'accesstoken', 'refreshtoken', 'sessiontoken', 'secret', 'signingsecret',
      'apikey', 'privatekey', 'authorization', 'cookie', 'setcookie', 'mobilenumber', 'phone',
    ]) {
      expect(SensitiveFieldList, name).toContain(name);
    }
  });

  it('holds lower-case names only, each once, so a lookup by lower-cased name is enough', () => {
    expect(SensitiveFieldList.every((n: string) => n === n.toLowerCase() && /^[a-z]+$/.test(n))).toBe(true);
    expect(new Set(SensitiveFieldList).size).toBe(SensitiveFieldList.length);
  });

  it('cannot be changed at run time', () => {
    expect(Object.isFrozen(SensitiveFieldList)).toBe(true);
    expect(() => (SensitiveFieldList as unknown as string[]).push('x')).toThrow();
  });
});
