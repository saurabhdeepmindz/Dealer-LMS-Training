/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/staff-sign-in-result.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-03
 * @story US-STF01-001
 * @contract API-STA-01
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-STF01-001-BE-03 | US-STF01-001 | API-STA-01 | criteria AC-SEC-STF01-41-05
 * @class SignInResultTransformer
 * In plain words: Builds the answer of API-STA-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SignInResultTransformer {

  /**
   * @story US-STF01-001  @contract API-STA-01  @subtask ST-STF01-001-BE-03
   * In plain words: return only what the contract answers: 200 {data:{secondStepRequired, role, passwordExpired}}. When no second step is needed and the password is not expired, the access and refresh ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResult(): void {
    // TODO: Return only what the contract answers: 200 {data:{secondStepRequired, role,
    //       passwordExpired}}. When no second step is needed and the password is not expired, the access and
    //       refresh values are set as secure, http-only, same-site cookies and the answer is not cacheable;
    //       when a second step is needed, only a short first-step proof cookie is set (no session yet).
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
