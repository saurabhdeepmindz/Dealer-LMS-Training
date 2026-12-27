/**
 * @file    checksum-guard.service.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/services/checksum-guard.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-05
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ChecksumGuard: compute, verify. Files: checked by content, kept safe, changes detected. In plain words: Used by FileStore; call directly to protect any other stored value.
 */

import { createHash, timingSafeEqual } from 'node:crypto';
import { FileRefusedException } from '../errors/file-refused.exception.js';

const SHA256_HEX = /^[0-9a-f]{64}$/;

/**
 * ChecksumGuard: compute, verify. Files: checked by content, kept safe, changes detected.
 * In plain words: Used by FileStore; call directly to protect any other stored value.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-05
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-05
 * @contract none
 * @ac       AC-US-PLT01-004-02
 * @dependencies none (framework only)
 */
export class ChecksumGuard {
  /**
   * ChecksumGuard.compute: the SHA-256 value of the bytes (64 lower-case hex characters).
   * In plain words: the fingerprint kept with a stored file.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-05
   * @contract none
   * @ac       AC-US-PLT01-004-02
   */
  compute(bytes: Uint8Array): string {
    if (!(bytes instanceof Uint8Array)) throw new Error('ChecksumGuard: the bytes are not a byte array');
    return createHash('sha256').update(bytes).digest('hex');
  }

  /**
   * ChecksumGuard.verify: Stored file checksum checked on read
   * In plain words: compares the fingerprint of the bytes read with the one kept when the file was stored; a difference, or a kept
   * value that is not a SHA-256 value, refuses the file with FileRefusedException (409). The comparison takes the same time
   * whatever the position of the first difference.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-05
   * @contract none
   * @ac       AC-US-PLT01-004-02
   */
  verify(bytes: Uint8Array, stored: string): void {
    if (!(bytes instanceof Uint8Array) || typeof stored !== 'string' || !SHA256_HEX.test(stored)) throw new FileRefusedException('changed');
    const now = Buffer.from(this.compute(bytes), 'hex');
    if (!timingSafeEqual(now, Buffer.from(stored, 'hex'))) throw new FileRefusedException('changed');
  }
}
