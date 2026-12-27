/**
 * @file    hashing-failed.exception.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/hashing-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-08
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * HashingFailedException: (refusal). Secrets: salted hashes and secure random. In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 */

import { BaseException } from './base.exception.js';

/**
 * HashingFailedException: (refusal). Secrets: salted hashes and secure random.
 * In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-08
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-08
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies none (framework only)
 */
export class HashingFailedException extends BaseException {
  static readonly CODE = 'HASHING_FAILED';
  static readonly MESSAGE = 'The request could not be completed.';

  constructor(cause?: unknown) {
    super(HashingFailedException.CODE, HashingFailedException.MESSAGE, 500, [], cause);
  }
}
