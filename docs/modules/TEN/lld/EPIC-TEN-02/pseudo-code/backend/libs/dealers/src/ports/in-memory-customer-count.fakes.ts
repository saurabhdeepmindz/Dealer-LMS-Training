/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/libs/dealers/src/ports/in-memory-customer-count.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-BE-06
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind fake  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-BE-06 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class InMemoryCustomerCount
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryCustomerCount {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-06
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  countByDealer(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-BE-06
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
