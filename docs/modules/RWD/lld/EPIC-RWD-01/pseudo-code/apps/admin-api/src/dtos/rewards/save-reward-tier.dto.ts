/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/save-reward-tier.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-001-BE-02
 * @story US-RWD01-001
 * @contract TBD-RWD01-02 (TBD-Future)
 * @slice 1  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-001-BE-02 | US-RWD01-001 | TBD-RWD01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class SaveRewardTierDto
 * @owasp A03 AC-SEC-RWD01-X-12
 * Control (A03): It is refused or stored as plain text [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Names and checks the fields of the tier save. Anything not listed is refused.
 * @dependencies RewardTierService (ST-RWD01-001-BE-04); RewardDefaults.validityDays (ST-RWD01-001-BE-09); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SaveRewardTierDto {

  /**
   * @story US-RWD01-001  @contract TBD-RWD01-02 (TBD-Future)  @subtask ST-RWD01-001-BE-02
   * In plain words: declare tier (whole number 1 to 3, taken from the path; any other value is answered 404 as for an unknown tier).
   * @dependencies RewardTierService (ST-RWD01-001-BE-04); RewardDefaults.validityDays (ST-RWD01-001-BE-09); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  rules(): void {
    // TODO: 1 Declare tier (whole number 1 to 3, taken from the path; any other value is answered 404
    //       as for an unknown tier).
    // TODO: 2 Declare rewardType as one of points, discount, free service, other; refuse the call when
    //       it is missing or not one of the four (422, field named).
    // TODO: 3 Declare value as a number of 0 or more (required for points and discount; must be empty
    //       for other); a negative or non-numeric value is refused (422).
    // TODO: 4 Declare validityDays as a whole number of 1 or more; when empty RewardTierService fills
    //       RewardDefaults.validityDays.
    // TODO: 5 Declare fundingNote as plain text of at most 500 characters and description (type other
    //       only) as plain text of at most 500 characters (suggested).
    // TODO: 6 Declare no field for the stage condition and no field for the number of tiers, so that
    //       neither can be changed; StrictValidationPipe refuses any unknown field.
  }
}
