/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/change-coupon-definition.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-03
 * @story US-RWD01-003
 * @contract TBD-RWD01-06 (TBD-Future)
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-003-BE-03 | US-RWD01-003 | TBD-RWD01-06 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ChangeCouponDefinitionDto
 * In plain words: Names and checks the fields that may change on a definition.
 * @dependencies CreateCouponDefinitionDto (ST-RWD01-003-BE-02); DefinitionChangePolicy (ST-RWD01-003-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ChangeCouponDefinitionDto {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-06 (TBD-Future)  @subtask ST-RWD01-003-BE-03
   * In plain words: declare name, value, validityDays, limit and active with the same rules as CreateCouponDefinitionDto; every field is optional but at least one must be present.
   * @dependencies CreateCouponDefinitionDto (ST-RWD01-003-BE-02); DefinitionChangePolicy (ST-RWD01-003-BE-08); StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  rules(): void {
    // TODO: 1 Declare name, value, validityDays, limit and active with the same rules as
    //       CreateCouponDefinitionDto; every field is optional but at least one must be present.
    // TODO: 2 Declare no type, tier or owner field: those cannot change after coupons exist
    //       (DefinitionChangePolicy gives the reason).
    // TODO: 3 Unknown fields are refused by StrictValidationPipe.
  }
}
