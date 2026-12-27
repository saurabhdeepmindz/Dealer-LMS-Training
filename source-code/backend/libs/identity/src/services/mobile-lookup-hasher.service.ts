/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-lookup-hasher.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-07
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */
import type { HmacSigner } from '@libs/common';

/** The name of the key for the lookup hash (kept in the key service, never in code). */
export const MOBILE_LOOKUP_KEY = 'mobile-lookup';

const TEN_DIGITS = /^[0-9]{10}$/;
const TENANT = /^[A-Za-z0-9_-]{1,64}$/;

/**
 * MobileLookupHasher: hash. The keyed hash that finds a customer by mobile number without storing the number in the clear.
 * In plain words: signs the tenant and the ten digits of the number (MobileNumberPolicy gives them) with the lookup key (HmacSigner,
 * key from the key service) and gives the hash as text. The same number gives the same hash inside one tenant, so the same
 * Customer ID is found on a kiosk and on a phone; the same number in another tenant gives another hash, so two tenants cannot be
 * linked through it. A value that is not ten digits is refused.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-07
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-07
 * @contract API-AUTH-01
 * @owasp A02 AC-SEC-CUS-02-03
 * @dependencies HmacSigner.sign (ST-PLT01-004-BE-02); KeyServicePort.getKey (ST-PLT01-004-BE-07); Customer (ST-CUS01-003-BE-10)
 */
export class MobileLookupHasher {
  constructor(private readonly signer: Pick<HmacSigner, 'sign'>) {}

  async hash(tenantId: string, tenDigits: string): Promise<string> {
    if (typeof tenantId !== 'string' || !TENANT.test(tenantId)) throw new Error('MobileLookupHasher: the tenant is missing or not usable');
    if (typeof tenDigits !== 'string' || !TEN_DIGITS.test(tenDigits)) throw new Error('MobileLookupHasher: the number must be the ten digits');
    return this.signer.sign(`${tenantId}:${tenDigits}`, MOBILE_LOOKUP_KEY);
  }
}
