/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/constants/coupon-definition-lists.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-09
 * @story US-RWD01-003
 * @contract TBD-RWD01-04 (TBD-Future)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-003-BE-09 | US-RWD01-003 | TBD-RWD01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponDefinitionLists
 * @owasp A03 AC-SEC-RWD01-X-13
 * Control (A03): It is refused [Reuse SortFilterWhitelist (LLD-EPIC-PLT-01)]
 * In plain words: The names of the sort and filter fields that the definition list accepts.
 * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponDefinitionLists {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04 (TBD-Future)  @subtask ST-RWD01-003-BE-09
   * In plain words: sort names: name, type, tier, createdAt; filter names: type, tier, active, owner (suggested list).
   * @dependencies SortFilterWhitelist.assertSort (LLD-EPIC-PLT-01, ST-PLT01-002-BE-02)
   */
  names(): void {
    // TODO: Sort names: name, type, tier, createdAt; filter names: type, tier, active, owner
    //       (suggested list).
    // TODO: Export them as the arrays SortFilterWhitelist.assertSort and assertFilter check against.
  }
}
