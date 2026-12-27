/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/customer-count.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-05
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind port  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-05 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class CustomerCountPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the customer library: countByDealer(dealerIds) returns a number per dealer, nothing else.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface CustomerCountPort {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-05
   * In plain words: contract of countByDealer: input, answer and refusals as in the register of LLD section 3 (Implemented by the customer library: countByDealer(dealerIds) returns a number per dealer, ...
   * @dependencies none
   */
  // TODO: Contract of countByDealer: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the customer library: countByDealer(dealerIds) returns a number per dealer,
  //       nothing else.).
  countByDealer(): unknown;
}
