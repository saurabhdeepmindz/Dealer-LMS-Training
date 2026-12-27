/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/mobile-number.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-06
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind policy
 */
import { BaseException } from '@libs/common';

const PATTERN = /^\+?[0-9]{10,13}$/;

/**
 * MobileNumberPolicy: normalize. The one place that decides what a mobile number is.
 * In plain words: accepts the pattern of API-AUTH-01 (an optional plus, then 10 to 13 digits), removes a leading +91 or 91 so that
 * ten digits are left, and refuses everything else with the standard 422 naming the field. Every lookup and hash uses only the
 * ten digits this gives back, so the same number found on a kiosk and on a phone is the same number.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-06
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-06
 * @contract API-AUTH-01
 * @dependencies none
 */
export class MobileNumberPolicy {
  /** The ten digits of a good number. Anything else: the standard 422 with the field `mobile`. */
  normalize(raw: unknown, field = 'mobile'): string {
    const refuse = (): never => {
      throw new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field, message: 'Not a valid mobile number.' }]);
    };
    if (typeof raw !== 'string' || !PATTERN.test(raw)) return refuse();
    const digits = raw.replace('+', '');
    const ten = digits.length === 10 ? digits : digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : undefined;
    if (ten === undefined) return refuse();
    return ten;
  }
}
