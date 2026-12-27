/**
 * @file    media-address.port.spec.ts
 * @module  Content
 * @story   US-CUS03-003
 * @subtask ST-CUS03-003-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: MediaAddressPort is the named door to the signed, short-lived address of a picture or clip (file service of the content epic); isSignedAddress accepts the answer the owner epic will give and refuses anything else (a missing time limit, an address with a name and password in it, an extra field), so the resolver can fail closed on a bad answer.
 */
import { describe, expect, it } from 'vitest';
import { isSignedAddress } from './media-address.port.js';

const ok = { address: '/signed-files/a1', expiresAt: '2026-12-28T10:05:00.000Z' };

describe('isSignedAddress', () => {
  it('accepts an address and its time limit', () => {
    expect(isSignedAddress(ok)).toBe(true);
    expect(isSignedAddress({ address: 'https://files.example.test/signed/a1?sig=k2', expiresAt: '2026-12-28T10:05:00.000Z' })).toBe(true);
  });

  it('refuses a missing field, an empty address, a bad date and an extra field', () => {
    for (const bad of [null, 'x', [], {}, { address: '/x' }, { expiresAt: ok.expiresAt }, { ...ok, address: '' }, { ...ok, address: 'a b' }, { ...ok, expiresAt: 'tomorrow' }, { ...ok, expiresAt: 5 }, { ...ok, fileId: 'f1' }]) {
      expect(isSignedAddress(bad)).toBe(false);
    }
  });

  it('refuses an address that carries a user name or a password, and any address that is not a path or an https address', () => {
    for (const bad of ['https://who@files.example.test/a', 'http://files.example.test/a', 'ftp://files.example.test/a', 'javascript:alert(1)', '//files.example.test/a', 'signed-files/a1']) {
      expect(isSignedAddress({ ...ok, address: bad })).toBe(false);
    }
  });
});
