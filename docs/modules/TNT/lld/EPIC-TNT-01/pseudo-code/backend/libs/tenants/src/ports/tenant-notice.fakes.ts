/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-notice.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-004-BE-10
 * @story US-TNT01-004
 * @contract none
 * @slice 4  @action new  @kind fake
 */

/**
 * Class RTM: ST-TNT01-004-BE-10 | US-TNT01-004 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTenantNotice
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantNotice {

  /**
   * @story US-TNT01-004  @contract none  @subtask ST-TNT01-004-BE-10
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  notifyAdministrators(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
