/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/libs/reports/src/ports/in-memory-template-approval.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-007-BE-06
 * @story US-TEN03-007
 * @contract none
 * @slice 7  @action new  @kind fake  @phase 1
 */

/**
 * Class RTM: ST-TEN03-007-BE-06 | US-TEN03-007 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTemplateApproval
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTemplateApproval {

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-06
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  isApproved(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-TEN03-007  @contract none  @subtask ST-TEN03-007-BE-06
   * In plain words: fill the stand-in with the values a test wants (tenant, dealer, look ...).
   * @dependencies none
   */
  seed(): void {
    // TODO: Fill the stand-in with the values a test wants (tenant, dealer, look ...).
  }
}
