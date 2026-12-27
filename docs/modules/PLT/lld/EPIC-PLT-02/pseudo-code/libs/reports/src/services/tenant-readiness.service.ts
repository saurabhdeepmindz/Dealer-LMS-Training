/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/services/tenant-readiness.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-003-BE-02
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-003-BE-02 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantReadiness
 * In plain words: Part of the story. Others use it: The tenant open operation of the tenants epic calls assertCanOpen(tenantId) before it sets the status to open.
 * @dependencies MinimumSetPolicy.items (ST-PLT02-003-BE-03); TenantMinimumSetReaderPort.read (ST-PLT02-003-BE-04); TenantReadiness.check (ST-PLT02-003-BE-02); TenantNotReadyException (ST-PLT02-003-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantReadiness {

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-02
   * In plain words: read the facts with TenantMinimumSetReaderPort.read(tenantId).
   * @dependencies MinimumSetPolicy.items (ST-PLT02-003-BE-03); TenantMinimumSetReaderPort.read (ST-PLT02-003-BE-04)
   */
  check(): void {
    // TODO: 1 Read the facts with TenantMinimumSetReaderPort.read(tenantId).
    // TODO: 2 For each item of MinimumSetPolicy.items (languages, branding, one published lesson, a
    //       dealer, a Tenant Administrator; suggested, point P-6) mark present or missing.
    // TODO: 3 Return the items and ready = all present.
    // TODO: 4 Read only: nothing is changed.
  }

  /**
   * @story US-PLT02-003  @contract TBD-PLT02-02 (TBD-Future)  @subtask ST-PLT02-003-BE-02
   * In plain words: call check; if not ready throw TenantNotReadyException with the missing items. The status change itself belongs to the tenants epic.
   * @dependencies TenantReadiness.check (ST-PLT02-003-BE-02); TenantNotReadyException (ST-PLT02-003-BE-06)
   */
  assertCanOpen(): void {
    // TODO: Call check; if not ready throw TenantNotReadyException with the missing items. The status
    //       change itself belongs to the tenants epic.
  }
}
