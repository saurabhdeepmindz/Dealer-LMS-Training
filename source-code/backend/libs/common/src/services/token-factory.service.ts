/**
 * @file    token-factory.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/token-factory.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-03
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TokenFactory: create, hashForStore. Secrets: salted hashes and secure random. In plain words: Make every session value, reset link, key or one-time value with create; store only hashForStore.
 */

import { createHmac } from 'node:crypto';
import { SecureRandom } from './secure-random.service.js';

/** Only what the factory needs from the key service (KeyServicePort fits it; no import of a higher library). */
export interface TokenKeyProvider {
  getKey(name: string): Promise<Buffer>;
}

const KEY_NAME = 'token-hash';
const MIN_BYTES = 32;

/**
 * TokenFactory: create, hashForStore. Secrets: salted hashes and secure random.
 * In plain words: Make every session value, reset link, key or one-time value with create; store only hashForStore.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-03
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-03
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @ac       AC-US-PLT01-008-02
 * @owasp A02 AC-SEC-PLT-12
 * @dependencies SecureRandom.token, KeyServicePort.getKey
 */
export class TokenFactory {
  constructor(private readonly random: SecureRandom, private readonly keys: TokenKeyProvider) {}

  /** A new random value (shown to the caller once) with the form to store. */
  // @fix DEF-PLT-010: a prefix is part of the value and of what is hashed
  async create(byteLength: number = MIN_BYTES, prefix?: string): Promise<{ value: string; stored: string }> {
    if (!Number.isInteger(byteLength) || byteLength < MIN_BYTES) throw new Error('TokenFactory.create: a token needs at least 32 bytes');
    const random = this.random.token(byteLength);
    const value = prefix ? `${prefix}.${random}` : random;
    return { value, stored: await this.hashForStore(value) };
  }

  /** Keyed hash (HMAC-SHA256, hex) of a value that is already random; the original is never stored. */
  async hashForStore(value: string): Promise<string> {
    if (typeof value !== 'string' || value.length === 0) throw new Error('TokenFactory.hashForStore: the value must be text');
    const key = await this.keys.getKey(KEY_NAME);
    if (!Buffer.isBuffer(key) || key.length < MIN_BYTES) throw new Error('TokenFactory.hashForStore: the key must be at least 32 bytes');
    return createHmac('sha256', key).update(value, 'utf8').digest('hex');
  }
}
