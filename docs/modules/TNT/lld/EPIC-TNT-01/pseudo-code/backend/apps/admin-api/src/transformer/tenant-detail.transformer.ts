/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-detail.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-003-BE-02
 * @story US-TNT01-003
 * @contract API-PLT-03
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-TNT01-003-BE-02 | US-TNT01-003 | API-PLT-03 | criteria none of its own (platform controls apply)
 * @class TenantDetailTransformer
 * In plain words: Builds the answer of API-PLT-03 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantDetailTransformer {

  /**
   * @story US-TNT01-003  @contract API-PLT-03  @subtask ST-TNT01-003-BE-02
   * In plain words: return only what the contract answers: 200 {data:{tenantId, companyName, shortCode, programmeName, region, defaultLanguage, createdAt, primaryContact:{name, email}, dealers, customers, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResult(): void {
    // TODO: Return only what the contract answers: 200 {data:{tenantId, companyName, shortCode,
    //       programmeName, region, defaultLanguage, createdAt, primaryContact:{name, email}, dealers,
    //       customers, state, modelSet:{mode, summary}, usage:{assistantQuestions:{used, limit}},
    //       history:[{when, change, by, reason}]}} (suggested shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
