/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-003-BE-05
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind fake
 */

/**
 * Class RTM: ST-PLT02-003-BE-05 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class InMemoryTenantMinimumSetReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantMinimumSetReader {

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-05
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  read(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-05
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
