/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/mobile-number.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-003-BE-06
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS01-003-BE-06 | US-CUS01-003 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class MobileNumberPolicy
 * In plain words: The one place that decides what a valid mobile number looks like.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MobileNumberPolicy {

  /**
   * @story US-CUS01-003  @contract API-AUTH-01  @subtask ST-CUS01-003-BE-06
   * In plain words: turns what the customer typed into ten digits
   * @dependencies none
   */
  normalize(): void {
    // TODO: 1 Accept the pattern ^\+?[0-9]{10,13}$ (API-AUTH-01).
    // TODO: 2 Remove a leading +91 or 91 so that ten digits are left; refuse anything else with a 422
    //       naming the field.
    // TODO: 3 Return the ten digits; every lookup and hash uses only this value.
  }
}
