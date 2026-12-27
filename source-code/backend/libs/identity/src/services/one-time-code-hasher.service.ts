/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/one-time-code-hasher.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-05
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind service
 */
import type { HmacSigner } from '@libs/common';

/** The name of the key for the code hash (kept in the key service, never in code). */
export const ONE_TIME_CODE_KEY = 'one-time-code';

const DIGITS = /^[0-9]{4,8}$/;
const RECORD_ID = /^[A-Za-z0-9_-]{1,64}$/;

/**
 * OneTimeCodeHasher: hash, matches. Keeps a code unreadable at rest.
 * In plain words: `hash` is the keyed hash (HmacSigner.sign, key from the key service) over the code and the id of the code record,
 * so the same digits give another hash for another record. `matches` hashes the typed code the same way and compares it with the
 * stored hash in constant time (HmacSigner.verify); it answers true or false only, and a typed value that is not 4 to 8 digits is
 * simply false. The code and the stored hash are never logged and never put in a message. The code itself is made elsewhere from
 * the secure random source and is never kept.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-05
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-05
 * @contract API-AUTH-02
 * @ac       AC-US-CUS01-004-08
 * @owasp A02 AC-SEC-CUS-04-01
 * @dependencies HmacSigner.sign (ST-PLT01-004-BE-02); HmacSigner.verify (ST-PLT01-004-BE-02); KeyServicePort (ST-PLT01-008-BE-04)
 */
export class OneTimeCodeHasher {
  constructor(private readonly signer: Pick<HmacSigner, 'sign' | 'verify'>) {}

  async hash(code: string, codeRecordId: string): Promise<string> {
    if (typeof code !== 'string' || !DIGITS.test(code)) throw new Error('OneTimeCodeHasher: the code must be 4 to 8 digits');
    if (typeof codeRecordId !== 'string' || !RECORD_ID.test(codeRecordId)) throw new Error('OneTimeCodeHasher: the code record id is missing or not usable');
    return this.signer.sign(`${codeRecordId}:${code}`, ONE_TIME_CODE_KEY);
  }

  async matches(typed: unknown, codeRecordId: string, storedHash: string): Promise<boolean> {
    if (typeof typed !== 'string' || !DIGITS.test(typed) || typeof codeRecordId !== 'string' || !RECORD_ID.test(codeRecordId)) return false;
    return this.signer.verify(`${codeRecordId}:${typed}`, storedHash, ONE_TIME_CODE_KEY);
  }
}
