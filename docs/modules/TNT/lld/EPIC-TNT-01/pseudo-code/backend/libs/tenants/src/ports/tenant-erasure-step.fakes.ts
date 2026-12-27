/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-erasure-step.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-006-BE-04
 * @story US-TNT01-006
 * @contract none
 * @slice 6  @action new  @kind fake
 */

/**
 * Class RTM: ST-TNT01-006-BE-04 | US-TNT01-006 | none | criteria none of its own (platform controls apply)
 * @class InMemoryErasureStep
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryErasureStep {

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-04
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  name(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }

  /**
   * @story US-TNT01-006  @contract none  @subtask ST-TNT01-006-BE-04
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  erase(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
