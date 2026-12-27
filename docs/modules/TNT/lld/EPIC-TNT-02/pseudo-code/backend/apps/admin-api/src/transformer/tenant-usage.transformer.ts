/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/transformer/tenant-usage.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-007-BE-03
 * @story US-TNT02-007
 * @contract API-RES-06
 * @slice 7  @action new  @kind transformer
 */

/**
 * Class RTM: ST-TNT02-007-BE-03 | US-TNT02-007 | API-RES-06 | criteria none of its own (platform controls apply)
 * @class TenantUsageTransformer
 * In plain words: Builds the answer of API-RES-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantUsageTransformer {

  /**
   * @story US-TNT02-007  @contract API-RES-06  @subtask ST-TNT02-007-BE-03
   * In plain words: return only what the contract answers: 200 {data:{period, resetsOn, items:[{capability: assistantQuestions|languageModelCalls|speechMinutes, used, limit (or null), percentUsed, left, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toItems(): void {
    // TODO: Return only what the contract answers: 200 {data:{period, resetsOn, items:[{capability:
    //       assistantQuestions|languageModelCalls|speechMinutes, used, limit (or null), percentUsed, left,
    //       state: within|near_limit|limit_reached|no_limit}]}} (suggested shape); the tenant is read from
    //       the session
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
