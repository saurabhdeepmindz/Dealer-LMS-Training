/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/tenant-provider-key-store.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-04
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-002-BE-04 | US-TNT02-002 | none | criteria AC-SEC-TNT02-45-03
 * @class TenantProviderKeyStore
 * In plain words: Keeps provider keys in the secrets store; the table keeps path and last four characters.
 * @dependencies MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantProviderKeyStore {

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-04
   * In plain words: stores one provider key
   * @dependencies MaskedLogger (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
   */
  put(): void {
    // TODO: 1 Write the key to the secrets store under the tenant path; save only secret_path and the
    //       last four characters in tenant_provider_key_ref.
    // TODO: 2 The key never reaches a log (MaskedLogger), an audit entry or an answer.
  }

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-04
   * In plain words: tells which keys are present
   * @dependencies none
   */
  flags(): void {
    // TODO: Read tenant_provider_key_ref and return provider and present true or false; never the path
    //       or the last four.
  }
}
