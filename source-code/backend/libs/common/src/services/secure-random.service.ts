/**
 * @file    secure-random.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/secure-random.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-01
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecureRandom: bytes, token, digits. Secrets: salted hashes and secure random. In plain words: Only source of random values; a non-secure random call fails the build.
 */

import { randomBytes, randomInt } from 'node:crypto';

/** The operating-system source. A test may give another; production uses the default. */
export interface RandomSource {
  bytes(length: number): Buffer;
  int(minInclusive: number, maxExclusive: number): number;
}

const SYSTEM: RandomSource = { bytes: (n) => randomBytes(n), int: (min, max) => randomInt(min, max) };
const MIN_TOKEN_BYTES = 32;
const MAX_BYTES = 1024;
const MIN_DIGITS = 6;
const MAX_DIGITS = 12;
const DECIMAL_BASE = 10;

/**
 * SecureRandom: bytes, token, digits. Secrets: salted hashes and secure random.
 * In plain words: Only source of random values; a non-secure random call fails the build.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-01
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-01
 * @contract none
 * @ac       AC-US-PLT01-008-02
 * @dependencies none (framework only)
 */
export class SecureRandom {
  constructor(private readonly source: RandomSource = SYSTEM) {}

  /** `length` random bytes from the secure source (a whole number from 1 to 1024). */
  bytes(length: number): Buffer {
    if (!Number.isInteger(length) || length < 1 || length > MAX_BYTES) throw new Error('SecureRandom.bytes: the length must be a whole number from 1 to 1024');
    return this.source.bytes(length);
  }

  /** A token in URL-safe text: at least 32 random bytes (the default), so it can be guessed only by chance. */
  token(byteLength: number = MIN_TOKEN_BYTES): string {
    if (!Number.isInteger(byteLength) || byteLength < MIN_TOKEN_BYTES) throw new Error('SecureRandom.token: a token needs at least 32 bytes');
    return this.bytes(byteLength).toString('base64url');
  }

  /** A one-time number of 6 to 12 digits, each digit drawn evenly from the secure source; leading zeros are kept. */
  digits(count: number): string {
    if (!Number.isInteger(count) || count < MIN_DIGITS || count > MAX_DIGITS) throw new Error('SecureRandom.digits: 6 to 12 digits');
    let out = '';
    for (let i = 0; i < count; i += 1) out += String(this.source.int(0, DECIMAL_BASE));
    return out;
  }
}
