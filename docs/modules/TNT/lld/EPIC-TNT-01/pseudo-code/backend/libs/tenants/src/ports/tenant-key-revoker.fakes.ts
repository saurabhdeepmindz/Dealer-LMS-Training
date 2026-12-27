/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/tenant-key-revoker.fakes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-005-BE-08
 * @story US-TNT01-005
 * @contract none
 * @slice 5  @action new  @kind fake
 */

/**
 * Class RTM: ST-TNT01-005-BE-08 | US-TNT01-005 | none | criteria none of its own (platform controls apply)
 * @class InMemoryTenantKeyRevoker
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantKeyRevoker {

  /**
   * @story US-TNT01-005  @contract none  @subtask ST-TNT01-005-BE-08
   * In plain words: behave as the real class will, from the values given to seed(); keep everything in memory.
   * @dependencies none
   */
  revokeAll(): void {
    // TODO: Behave as the real class will, from the values given to seed(); keep everything in memory.
  }
}
