/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/mobile-masker.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-07
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind service
 */
const TEN_DIGITS = /^[0-9]{10}$/;

/**
 * MobileMasker: forDisplay. The one way a mobile number is shown.
 * In plain words: gives +91, the first two digits, XXXX and the last four digits: +91 98XXXX4821. Every response or audit entry
 * that names a number uses this and nothing else. It takes the ten digits that MobileNumberPolicy gives; anything else is refused,
 * so a half-masked or unchecked value can never be shown.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-07
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-07
 * @contract API-AUTH-02
 * @dependencies none
 */
export class MobileMasker {
  forDisplay(tenDigits: string): string {
    if (typeof tenDigits !== 'string' || !TEN_DIGITS.test(tenDigits)) throw new Error('MobileMasker: the number must be the ten digits');
    return `+91 ${tenDigits.slice(0, 2)}XXXX${tenDigits.slice(6)}`;
  }
}
