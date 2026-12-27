/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/tenant-totals-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-011-BE-04
 * @story US-DLR01-011
 * @contract none
 * @slice 11  @action new  @kind fake
 */

/**
 * Class RTM: ST-DLR01-011-BE-04 | US-DLR01-011 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTenantTotalsReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantTotalsReader {

  /**
   * @story US-DLR01-011  @contract none  @subtask ST-DLR01-011-BE-04
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, customer ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, customer ...).
  }

  /**
   * @story US-DLR01-011  @contract none  @subtask ST-DLR01-011-BE-04
   * In plain words: keep everything in memory: answer from the values given to seed(); a call for something never seeded gets the same 'nothing found' answer as the real class, not an error.
   * @dependencies none
   */
  totalsForPeriod(): void {
    // TODO: Keep everything in memory: answer from the values given to seed(); a call for something
    //       never seeded gets the same 'nothing found' answer as the real class, not an error.
    // TODO: Never read or write a file, a table or the network; failNext, where the class has it,
    //       makes the next call fail once.
  }
}
