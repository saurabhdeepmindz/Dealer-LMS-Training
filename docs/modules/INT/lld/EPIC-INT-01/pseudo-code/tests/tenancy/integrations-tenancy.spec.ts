/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/tests/tenancy/integrations-tenancy.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-002-BE-02
 * @story US-INT01-002
 * @contract none
 * @slice 2  @action TenancyProbe  @kind test
 */

/**
 * Class RTM: ST-INT01-002-BE-02 | US-INT01-002 | none | criteria none of its own (platform controls apply)
 * @class IntegrationsTenancyProbe
 * @owasp A01 AC-SEC-INT01-X-02
 * Control (A01): A tenant id in the request is ignored or refused; another tenant's record is never returned or changed [Reuse TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01)]
 * In plain words: Probe that tries to read and write across a tenant border on the routes of this epic.
 * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class IntegrationsTenancyProbe {

  /**
   * @story US-INT01-002  @contract none  @subtask ST-INT01-002-BE-02
   * In plain words: add each tenant-owned resource of this epic (api_key, api_key_usage, webhook_subscription, webhook_message) to the platform tenancy probe: a caller or key of tenant A asks for the id of ...
   * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  crossTenantRead(): void {
    // TODO: Add each tenant-owned resource of this epic (api_key, api_key_usage, webhook_subscription,
    //       webhook_message) to the platform tenancy probe: a caller or key of tenant A asks for the id of a
    //       record of tenant B and gets nothing.
  }

  /**
   * @story US-INT01-002  @contract none  @subtask ST-INT01-002-BE-02
   * In plain words: create a key and a web address for tenant B; as the Tenant Administrator of tenant A send a revoke, a change and a removal naming those ids.
   * @dependencies none
   */
  crossTenantWrite(): void {
    // TODO: 1 Create a key and a web address for tenant B; as the Tenant Administrator of tenant A
    //       send a revoke, a change and a removal naming those ids.
    // TODO: 2 Expect 404 each time, the same as for an id that does not exist, and no change in tenant
    //       B's rows.
  }
}
