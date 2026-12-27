/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-coupon-report.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-03
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind transformer
 */

/**
 * Class RTM: ST-DLR01-002-BE-03 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponReportTransformer
 * In plain words: Builds the coupon report answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponReportTransformer {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-03
   * In plain words: return the rows (coupon name, customer first name, value, state; for a redeemed row the redemption date and the staff member's name) and the totals per state (count and value).
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return the rows (coupon name, customer first name, value, state; for a redeemed row the
    //       redemption date and the staff member's name) and the totals per state (count and value).
    // TODO: 2 A tenant coupon redeemed at another dealer is shown as 'Redeemed elsewhere' without that
    //       dealer's name; the coupon code and the phone number are never returned.
  }
}
