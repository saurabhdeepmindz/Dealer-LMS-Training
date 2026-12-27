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

import { argon2Sync, timingSafeEqual } from 'node:crypto';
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
const VERSION = 19;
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
  private dummyTag: Buffer | undefined;

  constructor(private readonly random: SecureRandom = new SecureRandom(), private readonly cost: HashCost = DEFAULT_COST) {}

  /** Salted argon2id hash in the standard encoded form; the original is never part of it. */
  hash(secret: string): string {
    if (typeof secret !== 'string' || secret.length === 0) throw new HashingFailedException();
    try {
      const salt = this.random.bytes(SALT_BYTES);
      const tag = this.derive(secret, salt, this.cost);
      const { memoryKib: m, passes: t, parallelism: p } = this.cost;
      return `$argon2id$v=${VERSION}$m=${m},t=${t},p=${p}$${b64(salt)}$${b64(tag)}`;
    } catch (cause) {
      throw new HashingFailedException(cause);
    }
  }

  /** True only when the secret matches the stored hash; a stored value that is not a valid hash is simply false. */
  verify(secret: string, stored: string): boolean {
    if (typeof secret !== 'string' || typeof stored !== 'string') return false;
    const m = PHC.exec(stored);
    if (!m) return false;
    try {
      const cost = { memoryKib: Number(m[1]), passes: Number(m[2]), parallelism: Number(m[3]) };
      const salt = Buffer.from(m[4] as string, 'base64');
      const expected = Buffer.from(m[5] as string, 'base64');
      const actual = this.derive(secret, salt, cost, expected.length);
      return actual.length === expected.length && timingSafeEqual(actual, expected);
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
  verifyDummy(secret: string): boolean {
    // Same argon2id work (same cost) as a real check; the stored value is a fixed one made on first use.
    try {
      this.dummyTag ??= this.derive('dummy-secret-for-unknown-accounts', Buffer.alloc(SALT_BYTES, 1), this.cost);
      const actual = this.derive(typeof secret === 'string' ? secret : '', Buffer.alloc(SALT_BYTES, 1), this.cost);
      timingSafeEqual(actual, this.dummyTag);
    } catch {
      // A failure still ends as "not verified".
    }
    return false;
  }

  private derive(secret: string, salt: Buffer, cost: HashCost, tagLength: number = TAG_BYTES): Buffer {
    return argon2Sync('argon2id', {
      message: Buffer.from(secret, 'utf8'),
      nonce: salt,
      parallelism: cost.parallelism,
      tagLength,
      memory: cost.memoryKib,
      passes: cost.passes,
    });
  }
}

function b64(buf: Buffer): string {
  return buf.toString('base64').replace(/=+$/, '');
}
