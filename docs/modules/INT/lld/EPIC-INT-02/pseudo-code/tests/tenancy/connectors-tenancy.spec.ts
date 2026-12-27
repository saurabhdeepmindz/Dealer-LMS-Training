/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/tests/tenancy/connectors-tenancy.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-002-BE-09
 * @story US-INT02-002
 * @contract none
 * @slice 2  @action TenancyProbe  @kind test
 */

/**
 * Class RTM: ST-INT02-002-BE-09 | US-INT02-002 | none | criteria none of its own (platform controls apply)
 * @class ConnectorsTenancyProbe
 * @owasp A01 AC-SEC-INT02-X-02
 * Control (A01): A setting, import, layout or customer of another tenant is never returned or changed [Reuse TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)]
 * In plain words: Probe that tries to read and write across a tenant border on the connector routes.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorsTenancyProbe {

  /**
   * @story US-INT02-002  @contract none  @subtask ST-INT02-002-BE-09
   * In plain words: as the Tenant Administrator of tenant A read the settings, naming the kind of tenant B's row.
   * @dependencies none
   */
  crossTenantRead(): void {
    // TODO: 1 As the Tenant Administrator of tenant A read the settings, naming the kind of tenant B's
    //       row.
    // TODO: 2 Expect nothing of B (A's own row or not set), never B's values.
  }

  /**
   * @story US-INT02-002  @contract none  @subtask ST-INT02-002-BE-09
   * In plain words: as tenant A save and test a connector while naming tenant B in the body, the query and a header.
   * @dependencies none
   */
  crossTenantWrite(): void {
    // TODO: 1 As tenant A save and test a connector while naming tenant B in the body, the query and a
    //       header.
    // TODO: 2 Expect the tenant to be A's, and no change in B's row.
  }
}
