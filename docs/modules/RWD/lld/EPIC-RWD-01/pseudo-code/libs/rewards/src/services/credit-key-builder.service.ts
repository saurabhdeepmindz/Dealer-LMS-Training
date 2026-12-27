/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/services/credit-key-builder.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-02
 * @story US-RWD01-008
 * @contract TBD-RWD01-13 (TBD-Future)
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-008-BE-02 | US-RWD01-008 | TBD-RWD01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreditKeyBuilder
 * In plain words: Builds the unique key of a points credit.
 * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreditKeyBuilder {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-13 (TBD-Future)  @subtask ST-RWD01-008-BE-02
   * In plain words: join tenant id, customer id and tier into the key, in this order, with a fixed separator.
   * @dependencies HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
   */
  build(): void {
    // TODO: 1 Join tenant id, customer id and tier into the key, in this order, with a fixed
    //       separator.
    // TODO: 2 Hash the joined text with HmacSigner.sign so that the key carries no personal value and
    //       is the same for every repeat of the same grant.
    // TODO: 3 Return the key; it is stored before any call to the loyalty programme and never
    //       regenerated.
  }
}
