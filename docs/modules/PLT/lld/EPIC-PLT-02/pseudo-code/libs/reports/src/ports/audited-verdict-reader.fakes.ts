/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/audited-verdict-reader.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-012-BE-04
 * @story US-PLT02-012
 * @contract TBD-PLT02-03 (TBD-Future)
 * @slice 12  @action new  @kind fake
 */

/**
 * Class RTM: ST-PLT02-012-BE-04 | US-PLT02-012 | TBD-PLT02-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class InMemoryAuditedVerdictReader
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryAuditedVerdictReader {

  /**
   * @story US-PLT02-012  @contract TBD-PLT02-03 (TBD-Future)  @subtask ST-PLT02-012-BE-04
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }

  /**
   * @story US-PLT02-012  @contract TBD-PLT02-03 (TBD-Future)  @subtask ST-PLT02-012-BE-04
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  read(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
