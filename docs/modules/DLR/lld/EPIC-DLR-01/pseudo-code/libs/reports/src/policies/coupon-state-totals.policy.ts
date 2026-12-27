/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/coupon-state-totals.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-05
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-002-BE-05 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponStateTotals
 * In plain words: Keeps the grouping of coupons by state in one small place.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponStateTotals {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-05
   * In plain words: put each row in exactly one state: Redeemed when it has a redemption at this dealer, Expired when not redeemed and the expiry date has passed, else Valid.
   * @dependencies none
   */
  group(): void {
    // TODO: 1 Put each row in exactly one state: Redeemed when it has a redemption at this dealer,
    //       Expired when not redeemed and the expiry date has passed, else Valid.
    // TODO: 2 Add count and value per state and return the three groups.
  }

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-05
   * In plain words: return the sum of the three states (count and value); this is the 'Issued' figure shown.
   * @dependencies none
   */
  issuedTotal(): void {
    // TODO: Return the sum of the three states (count and value); this is the 'Issued' figure shown.
  }
}
