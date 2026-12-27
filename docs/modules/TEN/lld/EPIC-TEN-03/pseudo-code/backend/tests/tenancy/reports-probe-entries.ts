/**
 * @lld EPIC-TEN-03 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-03/LLD-EPIC-TEN-03-results-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-03/pseudo-code/backend/tests/tenancy/reports-probe-entries.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN03-001-IN-02
 * @story US-TEN03-001
 * @contract none
 * @slice 1  @action new  @kind test  @phase 1
 */

/**
 * Class RTM: ST-TEN03-001-IN-02 | US-TEN03-001 | none | criteria none of its own (platform controls apply)
 * @class ReportsProbeEntries
 * In plain words: Reports resources for the cross-tenant probe (platform TenancyProbe).
 * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReportsProbeEntries {

  /**
   * @story US-TEN03-001  @contract none  @subtask ST-TEN03-001-IN-02
   * In plain words: lists the resources once
   * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  register(): void {
    // TODO: Register the customer record, the certificate, the revoke action and the export by id with
    //       TenancyProbe.crossTenantRead; an id of another tenant must answer not found (AC-SEC-TEN03-36-02,
    //       37-02, 36-08).
  }
}
