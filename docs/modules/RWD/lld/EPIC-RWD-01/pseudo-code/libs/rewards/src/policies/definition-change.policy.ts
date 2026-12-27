/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/policies/definition-change.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-08
 * @story US-RWD01-003
 * @contract TBD-RWD01-06 (TBD-Future)
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-RWD01-003-BE-08 | US-RWD01-003 | TBD-RWD01-06 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DefinitionChangePolicy
 * In plain words: Keeps the rule that a change must not alter coupons already issued.
 * @dependencies ChangeCouponDefinitionDto (ST-RWD01-003-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DefinitionChangePolicy {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-06 (TBD-Future)  @subtask ST-RWD01-003-BE-08
   * In plain words: read issuedCount of the definition.
   * @dependencies ChangeCouponDefinitionDto (ST-RWD01-003-BE-03)
   */
  assertSafeChange(): void {
    // TODO: 1 Read issuedCount of the definition.
    // TODO: 2 When issuedCount is above 0, accept a change of name, limit (not below issuedCount) and
    //       active only; refuse a change of type, value, validityDays or tier with 422 naming the field.
    // TODO: 3 When nothing has been issued every field of ChangeCouponDefinitionDto may change.
  }
}
