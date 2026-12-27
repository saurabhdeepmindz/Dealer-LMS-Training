/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/ports/usage-export.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-006-BE-06
 * @story US-TNT02-006
 * @contract none
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT02-006-BE-06 | US-TNT02-006 | none | criteria AC-SEC-TNT02-46-07
 * @class UsageExportPort
 * @owasp A01 AC-SEC-TNT02-46-07
 * Control (A01): The exported file is reached only through a short-lived address for the requesting Platform Administrator [Reuse DownloadPermissionGuard, FileStore (LLD-EPIC-PLT-01)]
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: TBD-TNT02-01: starts the export job and returns a short-lived address; stand-in until the export story exists.
 * @dependencies FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface UsageExportPort {

  /**
   * @story US-TNT02-006  @contract none  @subtask ST-TNT02-006-BE-06
   * In plain words: TBD-Future: starts the export as a background job (B16) and returns a short-lived address for the requesting Platform Administrator only (FileStore and DownloadPermissionGuard of the ...
   * @dependencies FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); DownloadPermissionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-004-BE-08)
   */
  // TODO: TBD-Future: starts the export as a background job (B16) and returns a short-lived address
  //       for the requesting Platform Administrator only (FileStore and DownloadPermissionGuard of the
  //       platform).
  start(): unknown;
}
