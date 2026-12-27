/**
 * @file    kms-key-service.adapter.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/adapters/kms-key-service.adapter.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-05
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * KmsKeyServiceAdapter: getKey, currentKeyId. Secrets: salted hashes and secure random. In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 */

import { KeyServicePort } from '../ports/key-service.port.js';

/**
 * The two calls the adapter needs from the key service client. The cloud client package is not a dependency of
 * the project yet; the app wiring passes a real client that has these two methods.
 */
export interface KmsLike {
  fetchKey(name: string): Promise<Buffer>;
  activeKeyId(): Promise<string>;
}

const NAME = /^[A-Za-z0-9._-]{1,64}$/;
const MIN_KEY_BYTES = 32;

/**
 * KmsKeyServiceAdapter: getKey, currentKeyId. Secrets: salted hashes and secure random.
 * In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-05
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-05
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies none (framework only)
 */
export class KmsKeyServiceAdapter extends KeyServicePort {
  constructor(private readonly kms: KmsLike) {
    super();
  }

  /** The key bytes for `name` (a copy). Short or empty keys are refused; a client failure reaches the caller. */
  override async getKey(name: string): Promise<Buffer> {
    if (typeof name !== 'string' || !NAME.test(name)) throw new Error('KmsKeyServiceAdapter: the key name is not valid');
    const key = await this.kms.fetchKey(name);
    if (!Buffer.isBuffer(key) || key.length < MIN_KEY_BYTES) throw new Error('KmsKeyServiceAdapter: the key service gave no key of at least 32 bytes');
    return Buffer.from(key);
  }

  /** The id of the key to use now. */
  override async currentKeyId(): Promise<string> {
    const id = await this.kms.activeKeyId();
    if (typeof id !== 'string' || id.length === 0) throw new Error('KmsKeyServiceAdapter: the key service gave no key id');
    return id;
  }
}
