/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/apps/admin-api/src/transformer/me.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-003-BE-03
 * @story US-STF01-003
 * @contract API-STA-08
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-STF01-003-BE-03 | US-STF01-003 | API-STA-08 | criteria none of its own (platform controls apply)
 * @class MeTransformer
 * In plain words: Builds the answer of API-STA-08 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class MeTransformer {

  /**
   * @story US-STF01-003  @contract API-STA-08  @subtask ST-STF01-003-BE-03
   * In plain words: return only what the contract answers: 200 {data:{userId, name, email, role, tenant:{name, logo}, menu:[item], mustChangePassword}} (suggested shape)
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResult(): void {
    // TODO: Return only what the contract answers: 200 {data:{userId, name, email, role, tenant:{name,
    //       logo}, menu:[item], mustChangePassword}} (suggested shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
