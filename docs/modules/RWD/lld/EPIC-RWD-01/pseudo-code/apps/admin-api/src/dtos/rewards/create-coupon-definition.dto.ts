/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/dtos/rewards/create-coupon-definition.dto.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-02
 * @story US-RWD01-003
 * @contract TBD-RWD01-05 (TBD-Future)
 * @slice 3  @action new  @kind dto
 */

/**
 * Class RTM: ST-RWD01-003-BE-02 | US-RWD01-003 | TBD-RWD01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreateCouponDefinitionDto
 * In plain words: Names and checks the fields of a new coupon definition.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateCouponDefinitionDto {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-05 (TBD-Future)  @subtask ST-RWD01-003-BE-02
   * In plain words: name: plain text of 2 to 80 characters (suggested limits from the story); refuse markup.
   * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
   */
  rules(): void {
    // TODO: 1 name: plain text of 2 to 80 characters (suggested limits from the story); refuse markup.
    // TODO: 2 type: percent_off, amount_off or free_service; value: percent 1 to 100, amount 1 or
    //       more, none for free service.
    // TODO: 3 validityDays and limit: whole numbers of 1 or more; tier: 1, 2 or 3.
    // TODO: 4 No dealer id, tenant id or 'valid at' field: owner and scope come from the session;
    //       StrictValidationPipe refuses unknown fields.
  }
}
