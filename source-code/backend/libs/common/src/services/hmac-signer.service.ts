/**
 * @file    hmac-signer.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/hmac-signer.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-06
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * HmacSigner: sign, verify. Files: checked by content, kept safe, changes detected. In plain words: Sign and check any short code or message with a key from the key service.
 */

import { createHmac, timingSafeEqual } from 'node:crypto';

/** Where the key comes from (the key service, KeyServicePort of the infrastructure library fits). */
export interface SigningKeyProvider {
  getKey(name: string): Promise<Buffer>;
}

const KEY_NAME = /^[A-Za-z0-9._-]{1,64}$/;
const MIN_KEY_BYTES = 32;
const SIGNATURE = /^[0-9a-f]{64}$/;

/**
 * HmacSigner: sign, verify. Files: checked by content, kept safe, changes detected.
 * In plain words: Sign and check any short code or message with a key from the key service.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-06
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-06
 * @contract none
 * @ac       AC-US-PLT01-004-03
 * @owasp A08 AC-SEC-PLT-51
 * @dependencies none (framework only)
 */
export class HmacSigner {
  constructor(private readonly keys: SigningKeyProvider) {}

  /**
   * HmacSigner.sign: HMAC-SHA256 of the data with a key of the key service
   * In plain words: gives the signature (64 hex characters) of text or bytes; the key is never in the code and never shorter than 32 bytes.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-06
   * @contract none
   * @ac       AC-US-PLT01-004-03
   */
  async sign(data: string | Uint8Array, keyName: string): Promise<string> {
    const bytes = HmacSigner.bytes(data);
    const key = await this.key(keyName);
    return createHmac('sha256', key).update(bytes).digest('hex');
  }

  /**
   * HmacSigner.verify: Signed document changed after signing fails the check
   * In plain words: true only when the signature is the one this key makes for exactly this data; any change, an odd signature or a
   * key that is missing or weak gives false (never an exception, never a pass).
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-06
   * @contract none
   * @ac       AC-US-PLT01-004-03
   */
  async verify(data: string | Uint8Array, signature: string, keyName: string): Promise<boolean> {
    if (typeof signature !== 'string' || !SIGNATURE.test(signature)) return false;
    try {
      const made = Buffer.from(await this.sign(data, keyName), 'hex');
      return timingSafeEqual(made, Buffer.from(signature, 'hex'));
    } catch {
      return false;
    }
  }

  private async key(name: string): Promise<Buffer> {
    if (typeof name !== 'string' || !KEY_NAME.test(name)) throw new Error('HmacSigner: the key name is not allowed');
    const key = await this.keys.getKey(name);
    if (!Buffer.isBuffer(key) || key.length < MIN_KEY_BYTES) throw new Error('HmacSigner: the key is too short');
    return key;
  }

  private static bytes(data: unknown): Uint8Array {
    if (typeof data === 'string') return new TextEncoder().encode(data);
    if (data instanceof Uint8Array) return data;
    throw new Error('HmacSigner: the data is not text or bytes');
  }
}
