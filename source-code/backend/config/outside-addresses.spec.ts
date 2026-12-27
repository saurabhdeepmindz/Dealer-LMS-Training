/**
 * @file    outside-addresses.spec.ts
 * @module  Config
 * @story   US-PLT01-016
 * @subtask ST-PLT01-016-BE-03
 * @tc      TC-PLT01-016-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the list of outside addresses is one fixed list in the configuration, every entry is a name with a
 * public https address, and the allow list accepts the whole list.
 */
import { AddressAllowList } from '@libs/messaging';
import { describe, expect, it } from 'vitest';
import { OutsideAddresses } from './outside-addresses.js';

describe('OutsideAddresses', () => {
  /**
   * @tc TC-PLT01-016-S01
   * @ac AC-US-PLT01-016-01
   * @owasp A10 AC-SEC-PLT-60
   * Given the server would fetch an address, when the list is read, then it holds only the addresses of its configuration.
   */
  it('TC-PLT01-016-S01 is a fixed list that cannot be changed while the service runs', () => {
    expect(Object.isFrozen(OutsideAddresses)).toBe(true);
    expect(() => {
      (OutsideAddresses as Record<string, string>).evil = 'https://evil.example';
    }).toThrow();
    expect(Object.keys(OutsideAddresses)).not.toContain('evil');
  });

  it('TC-PLT01-016-S01 holds only names with public https addresses, and the allow list accepts the whole list', () => {
    expect(() => new AddressAllowList(OutsideAddresses)).not.toThrow();
    const list = new AddressAllowList(OutsideAddresses);
    for (const name of Object.keys(OutsideAddresses)) {
      expect(list.assertAllowed(name)).toMatch(/^https:\/\//);
    }
  });

  it('refuses every name that is not in it, including the one a user would choose', () => {
    expect(() => new AddressAllowList(OutsideAddresses).assertAllowed('anything-not-listed')).toThrow();
  });
});
