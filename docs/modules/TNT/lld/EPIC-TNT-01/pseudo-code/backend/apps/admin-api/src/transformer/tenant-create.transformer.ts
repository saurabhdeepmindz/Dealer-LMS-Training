/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-create.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-03
 * @story US-TNT01-002
 * @contract API-PLT-02
 * @slice 2  @action new  @kind transformer
 */

/**
 * Class RTM: ST-TNT01-002-BE-03 | US-TNT01-002 | API-PLT-02 | criteria AC-SEC-TNT01-43-06
 * @class TenantCreateTransformer
 * @owasp A02 AC-SEC-TNT01-43-06
 * Control (A02): The administrator's e-mail is masked in logs and shown only to platform administrators and that tenant's administrators [Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-PLT-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantCreateTransformer {

  /**
   * @story US-TNT01-002  @contract API-PLT-02  @subtask ST-TNT01-002-BE-03
   * In plain words: return only id, short code, name and invitationSent; the administrator's e-mail is not repeated, is masked in logs (LogMasker) and shown only to platform administrators and that tenant's ...
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  toResult(): void {
    // TODO: Return only id, short code, name and invitationSent; the administrator's e-mail is not
    //       repeated, is masked in logs (LogMasker) and shown only to platform administrators and that
    //       tenant's administrators.
  }
}
