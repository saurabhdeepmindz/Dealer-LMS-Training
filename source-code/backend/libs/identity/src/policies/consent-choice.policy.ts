/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/consent-choice.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-002-BE-08
 * @story US-CUS01-002
 * @contract API-AUTH-07
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS01-002-BE-08 | US-CUS01-002 | API-AUTH-07 | criteria none of its own (platform controls apply)
 * @class ConsentChoicePolicy
 * In plain words: Holds the rule of which choices a customer may withdraw.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConsentChoicePolicy {

  /**
   * @story US-CUS01-002  @contract API-AUTH-07  @subtask ST-CUS01-002-BE-08
   * In plain words: refuses a withdrawal of the choice the programme needs
   * @dependencies none
   */
  assertWithdrawable(): void {
    // TODO: 1 The learning record is always on and cannot be withdrawn: throw a standard 422 naming
    //       the field.
    // TODO: 2 Messages and improve-lessons may be withdrawn; a choice that is already off is ignored
    //       without an error.
  }
}
