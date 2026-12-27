/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/credit-status.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-09
 * @story US-RWD01-008
 * @contract TBD-RWD01-14 (TBD-Future)
 * @slice 8  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-008-BE-09 | US-RWD01-008 | TBD-RWD01-14 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreditStatusTransformer
 * In plain words: Builds the credit status answer without personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreditStatusTransformer {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-14 (TBD-Future)  @subtask ST-RWD01-008-BE-09
   * In plain words: return tier, points, status, tries, lastTryAt and nextTryAt for each credit; a customer reference (first name and last two digits of the id) only.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return tier, points, status, tries, lastTryAt and nextTryAt for each credit; a customer
    //       reference (first name and last two digits of the id) only.
    // TODO: 2 Never return the phone number, the full loyalty identifier or the credit key.
  }
}
