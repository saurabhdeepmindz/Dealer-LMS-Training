/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/user-list.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-007-BE-03
 * @story US-STF01-007
 * @contract API-ACC-01, API-ACC-07
 * @slice 7  @action new  @kind transformer
 */

/**
 * Class RTM: ST-STF01-007-BE-03 | US-STF01-007 | API-ACC-01, API-ACC-07 | criteria AC-SEC-STF01-39-09
 * @class UserListTransformer
 * @owasp A02 AC-SEC-STF01-39-09
 * Control (A02): User names and e-mails go only to the tenant's own administrators and are masked in logs [Reuse ResponseMapper, LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-ACC-01, API-ACC-07 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserListTransformer {

  /**
   * @story US-STF01-007  @contract API-ACC-01, API-ACC-07  @subtask ST-STF01-007-BE-03
   * In plain words: shape only the fields of the contract (no password hash, no secret); e-mail and name go only to the tenant's own administrators (route permission) and are masked in logs (LogMasker).
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  toPage(): void {
    // TODO: Shape only the fields of the contract (no password hash, no secret); e-mail and name go
    //       only to the tenant's own administrators (route permission) and are masked in logs (LogMasker).
  }

  /**
   * @story US-STF01-007  @contract API-ACC-01, API-ACC-07  @subtask ST-STF01-007-BE-03
   * In plain words: return only what the contract answers: 200 {data:[{userId, name, email, role, status, invitationExpired, isYou}], meta:{total, nextCursor}} (suggested shape); only the caller's own tenant
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toRoles(): void {
    // TODO: Return only what the contract answers: 200 {data:[{userId, name, email, role, status,
    //       invitationExpired, isYou}], meta:{total, nextCursor}} (suggested shape); only the caller's own
    //       tenant
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
