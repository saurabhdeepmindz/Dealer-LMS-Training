/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/limit-snapshot-cache.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-003-BE-05
 * @story US-TNT02-003
 * @contract none
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-003-BE-05 | US-TNT02-003 | none | criteria AC-SEC-TNT02-46-05
 * @class LimitSnapshotCache
 * In plain words: Keeps one limits snapshot per tenant for the limit checker.
 * @dependencies TenantLimitService.read (ST-TNT02-003-BE-03); TenantLimitService.set (ST-TNT02-003-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LimitSnapshotCache {

  /**
   * @story US-TNT02-003  @contract none  @subtask ST-TNT02-003-BE-05
   * In plain words: returns the limits of a tenant
   * @dependencies TenantLimitService.read (ST-TNT02-003-BE-03)
   */
  get(): void {
    // TODO: Read the snapshot from the cache; when missing read TenantLimitService.read and store it
    //       with a short life (suggested 60 seconds, to confirm); return null limits as 'no limit'.
  }

  /**
   * @story US-TNT02-003  @contract none  @subtask ST-TNT02-003-BE-05
   * In plain words: drops the snapshot of a tenant
   * @dependencies TenantLimitService.set (ST-TNT02-003-BE-03)
   */
  invalidate(): void {
    // TODO: Delete the cache entry of the tenant; called by TenantLimitService.set after the commit so
    //       the next check sees the new values.
  }
}
