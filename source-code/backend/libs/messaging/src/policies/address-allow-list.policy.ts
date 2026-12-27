/**
 * @file    address-allow-list.policy.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/address-allow-list.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-02
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AddressAllowList: assertAllowed. Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Used by the client.
 */

import { BaseException } from '@libs/common';

/** The name of a destination: lower-case letters, digits and hyphens. A name is never an address. */
const NAME = /^[a-z][a-z0-9-]{0,62}$/;
/** A path below the configured address: segments of plain characters, no empty or dot segment, no encoded dot. */
const PATH = /^\/([A-Za-z0-9_~-][A-Za-z0-9._~-]*(\/[A-Za-z0-9_~-][A-Za-z0-9._~-]*)*)?$/;
const PRIVATE_V4 = [/^0\./, /^10\./, /^127\./, /^169\.254\./, /^172\.(1[6-9]|2\d|3[01])\./, /^192\.168\./];

/**
 * AddressAllowList: assertAllowed. Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: Used by the client. The server calls a destination by NAME; the address behind the name is in the
 * configuration (OutsideAddresses). A name that is not in the list, or an address or path that a user supplied, is
 * refused with the standard error and never repeated in the answer.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-02
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-02
 * @contract none
 * @ac       AC-US-PLT01-016-01
 * @dependencies none (framework only)
 */
export class AddressAllowList {
  static readonly CODE = 'OUTSIDE_ADDRESS_NOT_ALLOWED';
  static readonly MESSAGE = 'The request names a destination that is not allowed.';

  private readonly addresses = new Map<string, URL>();

  /** The list is checked when it is made: a bad configured address stops the start, it is never met in a request. */
  constructor(configured: Readonly<Record<string, string>>) {
    for (const [name, address] of Object.entries(configured)) {
      if (!NAME.test(name)) throw new Error('AddressAllowList: a destination name must be lower-case letters, digits and hyphens');
      this.addresses.set(name, AddressAllowList.checked(name, address));
    }
  }

  /**
   * AddressAllowList.assertAllowed: returns the configured address of a destination name, or refuses.
   * In plain words: only a name in the list passes; anything else (an address, a path, another type) is refused.
   *
   * @story    US-PLT01-016
   * @subtask  ST-PLT01-016-BE-02
   * @contract none
   * @ac       AC-US-PLT01-016-01
   */
  assertAllowed(target: string): string {
    const url = typeof target === 'string' && NAME.test(target) ? this.addresses.get(target) : undefined;
    if (url === undefined) throw AddressAllowList.refusal();
    return url.toString();
  }

  /** The full address for a path below the configured address; a path that could leave the host is refused. */
  urlFor(target: string, path: string): string {
    const base = new URL(this.assertAllowed(target));
    if (typeof path !== 'string' || !PATH.test(path)) throw AddressAllowList.refusal();
    const joined = new URL(`${base.origin}${base.pathname.replace(/\/$/, '')}${path === '/' ? '' : path}`);
    if (joined.origin !== base.origin) throw AddressAllowList.refusal();
    return joined.toString();
  }

  private static refusal(): BaseException {
    return new BaseException(AddressAllowList.CODE, AddressAllowList.MESSAGE, 422, [{ field: 'destination', message: 'Not allowed.' }]);
  }

  private static checked(name: string, address: string): URL {
    let url: URL;
    try {
      url = new URL(address);
    } catch {
      throw new Error(`AddressAllowList: the address of ${name} is not an address`);
    }
    const host = url.hostname.toLowerCase();
    const bad = url.protocol !== 'https:' || url.username !== '' || url.password !== '' || host === 'localhost' || host.endsWith('.localhost')
      || host.startsWith('[') || PRIVATE_V4.some((p) => p.test(host));
    if (bad) throw new Error(`AddressAllowList: the address of ${name} must be a public https address without a login`);
    return url;
  }
}
