/**
 * @file    address-allow-list.policy.spec.ts
 * @module  Messaging
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-02
 * @tc      TC-PLT01-016-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the server calls only the addresses in its configuration, chosen by name; an address or a path
 * that a user supplied is refused with the standard error and never repeated.
 */
import { BaseException } from '@libs/common';
import { describe, expect, it } from 'vitest';
import { AddressAllowList } from './address-allow-list.policy.js';

const LIST = new AddressAllowList({ 'sms-provider': 'https://sms.example.test/v1', 'speech-provider': 'https://speech.example.test' });
const refusal = (fn: () => unknown): BaseException => {
  try {
    fn();
  } catch (e) {
    return e as BaseException;
  }
  throw new Error('expected a refusal');
};

describe('AddressAllowList.assertAllowed', () => {
  /**
   * @tc TC-PLT01-016-S01
   * @ac AC-US-PLT01-016-01
   * @owasp A10 AC-SEC-PLT-60
   * Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls
   * only addresses in its configuration.
   */
  it('TC-PLT01-016-S01 gives the configured address of a name in the list', () => {
    expect(LIST.assertAllowed('sms-provider')).toBe('https://sms.example.test/v1');
    expect(LIST.assertAllowed('speech-provider')).toBe('https://speech.example.test/');
  });

  it.each([
    'http://169.254.169.254/latest/meta-data',
    'https://sms.example.test/v1',
    'https://evil.example',
    '//evil.example',
    'localhost',
    '127.0.0.1:8080',
    'file:///etc/passwd',
    'sms-provider@evil.example',
    'sms-provider/../x',
    ' sms-provider',
    'SMS-PROVIDER',
    '',
    'unknown-provider',
  ])('TC-PLT01-016-S01 refuses %j: not a name in the list', (target) => {
    const e = refusal(() => LIST.assertAllowed(target));
    expect(e).toBeInstanceOf(BaseException);
    expect(e.status).toBe(422);
    expect(e.toBody('req-12345678')).toEqual({
      code: 'OUTSIDE_ADDRESS_NOT_ALLOWED',
      message: 'The request names a destination that is not allowed.',
      requestId: 'req-12345678',
      fields: [{ field: 'destination', message: 'Not allowed.' }],
    });
    if (target.length > 3) expect(JSON.stringify(e.toBody('r'))).not.toContain(target);
  });

  it.each(['__proto__', 'constructor', 'toString', 'hasOwnProperty'])('refuses the object property name %s (no inherited name is a destination)', (name) => {
    expect(refusal(() => LIST.assertAllowed(name)).code).toBe('OUTSIDE_ADDRESS_NOT_ALLOWED');
  });

  it('refuses a value that is not text', () => {
    for (const bad of [undefined, null, 5, {}, ['sms-provider']]) {
      expect(refusal(() => LIST.assertAllowed(bad as never)).code).toBe('OUTSIDE_ADDRESS_NOT_ALLOWED');
    }
  });

  it('keeps an empty list working: every name is refused', () => {
    expect(refusal(() => new AddressAllowList({}).assertAllowed('sms-provider')).status).toBe(422);
  });

  it('refuses a bad configured address when the list is made (start-up failure, not a request failure)', () => {
    for (const bad of [
      'http://sms.example.test', 'ftp://x.example.test', 'not a url', 'https://user:pw@sms.example.test',
      'https://127.0.0.1', 'https://localhost', 'https://10.0.0.5', 'https://192.168.1.1', 'https://172.16.0.1',
      'https://169.254.169.254', 'https://[::1]', 'https://0.0.0.0',
    ]) {
      expect(() => new AddressAllowList({ p: bad }), bad).toThrow(/AddressAllowList/);
    }
    expect(() => new AddressAllowList({ 'Bad Name': 'https://sms.example.test' })).toThrow(/AddressAllowList/);
  });

  it('answers with the path joined to the configured address and never leaves its host', () => {
    expect(LIST.urlFor('sms-provider', '/send')).toBe('https://sms.example.test/v1/send');
    for (const path of ['//evil.example/x', 'https://evil.example', '/../x', '/a/../../x', 'x', '/a b', '/a\\b', '/%2e%2e/x']) {
      expect(refusal(() => LIST.urlFor('sms-provider', path)).code, path).toBe('OUTSIDE_ADDRESS_NOT_ALLOWED');
    }
  });
});
