/**
 * @file    password-hasher.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/password-hasher.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-02
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PasswordHasher: hash, verify, needsRehash, verifyDummy. Secrets: salted hashes and secure random. In plain words: Hash any password-like secret; never store the original.
 */

import argon2 from 'argon2';
import { HashingFailedException } from '../errors/hashing-failed.exception.js';
import { SecureRandom } from './secure-random.service.js';

/** Argon2id cost. The default follows the OWASP minimum (19 MiB, 2 passes, 1 lane); a test may give a cheaper one. */
export interface HashCost {
  memoryKib: number;
  passes: number;
  parallelism: number;
}

const DEFAULT_COST: HashCost = { memoryKib: 19456, passes: 2, parallelism: 1 };
const SALT_BYTES = 16;
const TAG_BYTES = 32;
const PHC = /^\$argon2id\$v=19\$m=(\d+),t=(\d+),p=(\d+)\$([A-Za-z0-9+/]+)\$([A-Za-z0-9+/]+)$/;

/**
 * PasswordHasher: hash, verify, needsRehash, verifyDummy. Secrets: salted hashes and secure random.
 * In plain words: Hash any password-like secret; never store the original.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-02
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-02
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @owasp A02 AC-SEC-PLT-08
 * @dependencies SecureRandom.bytes
 */
export class PasswordHasher {
  private dummy: Promise<string> | undefined;

  constructor(private readonly random: SecureRandom = new SecureRandom(), private readonly cost: HashCost = DEFAULT_COST) {}

  /** Salted argon2id hash in the standard encoded form; the original is never part of it. */
  async hash(secret: string): Promise<string> {
    if (typeof secret !== 'string' || secret.length === 0) throw new HashingFailedException();
    try {
      return await this.make(secret, this.random.bytes(SALT_BYTES));
    } catch (cause) {
      throw new HashingFailedException(cause);
    }
  }

  /** True only when the secret matches the stored hash; a stored value that is not a valid hash is simply false. */
  async verify(secret: string, stored: string): Promise<boolean> {
    // Only our own format is handed to the library: anything else is simply not verified.
    if (typeof secret !== 'string' || typeof stored !== 'string' || !PHC.test(stored)) return false;
    try {
      return await argon2.verify(stored, secret);
    } catch {
      return false;
    }
  }

  /** True when the stored value is not argon2id or was made with a cost lower than the current one. */
  needsRehash(stored: string): boolean {
    const m = typeof stored === 'string' ? PHC.exec(stored) : null;
    if (!m) return true;
    return Number(m[1]) < this.cost.memoryKib || Number(m[2]) < this.cost.passes || Number(m[3]) < this.cost.parallelism;
  }

  /** For an unknown account: does the same work as a real check against a stored hash, then always says false. */
  async verifyDummy(secret: string): Promise<boolean> {
    // Same argon2id work (same cost) as a real check; the stored value is a fixed one made on first use.
    try {
      this.dummy ??= this.make('dummy-secret-for-unknown-accounts', Buffer.alloc(SALT_BYTES, 1));
      await argon2.verify(await this.dummy, typeof secret === 'string' ? secret : '');
    } catch {
      // A failure still ends as "not verified".
    }
    return false;
  }

  // The cost is always given: the library's own defaults are different from ours.
  private make(secret: string, salt: Buffer): Promise<string> {
    const { memoryKib: memoryCost, passes: timeCost, parallelism } = this.cost;
    return argon2.hash(secret, { type: argon2.argon2id, memoryCost, timeCost, parallelism, hashLength: TAG_BYTES, salt });
  }
}
