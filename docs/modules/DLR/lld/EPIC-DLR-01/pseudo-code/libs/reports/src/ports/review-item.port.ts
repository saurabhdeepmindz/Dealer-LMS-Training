/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/review-item.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-005-BE-04
 * @story US-DLR01-005
 * @contract TBD-DLR01-08 (TBD-Future)
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-005-BE-04 | US-DLR01-005 | TBD-DLR01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ReviewItemPort
 * In plain words: A named door to the unanswered-question review of the content epic.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface ReviewItemPort {

  /**
   * @story US-DLR01-005  @contract TBD-DLR01-08 (TBD-Future)  @subtask ST-DLR01-005-BE-04
   * In plain words: input: tenant, question key, period and dealer id. Answer: the item id.
   * @dependencies none
   */
  // TODO: 1 Input: tenant, question key, period and dealer id. Answer: the item id.
  // TODO: 2 Finds the one item for the question and period or creates it, and adds the dealer
  //       reference only: no staff name, no customer data, no phone number.
  addDealerReference(): unknown;
}
