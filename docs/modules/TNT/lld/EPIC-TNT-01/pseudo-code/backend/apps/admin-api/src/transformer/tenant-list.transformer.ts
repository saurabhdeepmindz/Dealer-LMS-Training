/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/transformer/tenant-list.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-001-BE-03
 * @story US-TNT01-001
 * @contract API-PLT-01
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-TNT01-001-BE-03 | US-TNT01-001 | API-PLT-01 | criteria none of its own (platform controls apply)
 * @class TenantListTransformer
 * In plain words: Builds the answer of API-PLT-01 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantListTransformer {

  /**
   * @story US-TNT01-001  @contract API-PLT-01  @subtask ST-TNT01-001-BE-03
   * In plain words: return only what the contract answers: 200 {data:[{tenantId, name, code, programmeName, dealers, customers, state}], meta:{total, nextCursor, counts:{active, suspended, offboarded, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toPage(): void {
    // TODO: Return only what the contract answers: 200 {data:[{tenantId, name, code, programmeName,
    //       dealers, customers, state}], meta:{total, nextCursor, counts:{active, suspended, offboarded,
    //       customersAcrossTenants}}} (suggested shape; the counts are open point P-9)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
