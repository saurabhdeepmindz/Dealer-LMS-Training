/**
 * @lld EPIC-TEN-02 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-02/LLD-EPIC-TEN-02-dealers-qr-channels-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-02/pseudo-code/backend/tests/tenancy/dealer-probe-entries.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN02-001-IN-02
 * @story US-TEN02-001
 * @contract none
 * @slice 1  @action new  @kind test  @phase 1
 */

/**
 * Class RTM: ST-TEN02-001-IN-02 | US-TEN02-001 | none | criteria none of its own (platform controls apply)
 * @class DealerProbeEntries
 * In plain words: Resources of this epic for the cross-tenant probe (platform TenancyProbe).
 * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerProbeEntries {

  /**
   * @story US-TEN02-001  @contract none  @subtask ST-TEN02-001-IN-02
   * In plain words: lists the dealer resources once
   * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  register(): void {
    // TODO: Register the dealer by id (API-NET-03, API-NET-06) and the dealer list (API-NET-01) with
    //       TenancyProbe.crossTenantRead; the probe expects not found for an id of another tenant
    //       (AC-SEC-TEN02-35-02).
  }
}
