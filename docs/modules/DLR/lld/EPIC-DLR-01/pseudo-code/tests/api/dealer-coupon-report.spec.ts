/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/api/dealer-coupon-report.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-11
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-002-BE-11 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponReportSpec
 * In plain words: Test of the coupon report: own dealer only, totals add up, page limit, staff refused.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponReportSpec {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-11
   * In plain words: seed coupons of dealer D1 and D2 and a tenant coupon redeemed at D2; read the list as the Administrator of D1.
   * @dependencies none
   */
  assertOwnDealerOnly(): void {
    // TODO: 1 Seed coupons of dealer D1 and D2 and a tenant coupon redeemed at D2; read the list as
    //       the Administrator of D1.
    // TODO: 2 Expect only D1's customers and D1's redemptions; the D2 redemption shows as 'Redeemed
    //       elsewhere' with no dealer name.
  }

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-11
   * In plain words: read the list with every state present.
   * @dependencies none
   */
  assertTotalsAddUp(): void {
    // TODO: 1 Read the list with every state present.
    // TODO: 2 Expect the sum of the states equal to the rows listed and Issued equal to Valid plus
    //       Redeemed plus Expired.
  }

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-11
   * In plain words: ask for a page size above the limit.
   * @dependencies none
   */
  assertPageLimit(): void {
    // TODO: 1 Ask for a page size above the limit.
    // TODO: 2 Expect 422 (or the limit applied, as the limiter is set) and no more rows than the
    //       limit.
  }

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-11
   * In plain words: call the list as Dealer Staff, Content Owner and with no session.
   * @dependencies none
   */
  assertStaffRefused(): void {
    // TODO: 1 Call the list as Dealer Staff, Content Owner and with no session.
    // TODO: 2 Expect a refusal on each and one security-log entry.
  }
}
