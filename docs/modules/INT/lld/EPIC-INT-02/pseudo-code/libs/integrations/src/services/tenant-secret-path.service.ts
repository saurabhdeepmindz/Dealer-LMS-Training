/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/services/tenant-secret-path.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-004-BE-02
 * @story US-INT02-004
 * @contract none
 * @slice 4  @action TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT02-004-BE-02 | US-INT02-004 | none | criteria none of its own (platform controls apply)
 * @class TenantSecretPath
 * In plain words: Does one job of the story: connector secrets live in the secrets store and never appear anywhere else.
 * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantSecretPath {

  /**
   * @story US-INT02-004  @contract none  @subtask ST-INT02-004-BE-02
   * In plain words: build the path <tenant>/<area>/<name> from the tenant of TenantContext and a name that has only letters, digits and hyphens.
   * @dependencies TenantContext (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  forTenant(): void {
    // TODO: 1 Build the path <tenant>/<area>/<name> from the tenant of TenantContext and a name that
    //       has only letters, digits and hyphens.
    // TODO: 2 Refuse a name with a slash, dot-dot or any other character, so that one tenant can never
    //       name another tenant's path.
  }
}
