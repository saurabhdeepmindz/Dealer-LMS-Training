/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/services/tenant-history-writer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-09
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-002-BE-09 | US-TNT01-002 | none | criteria AC-SEC-TNT01-44-08
 * @class TenantHistoryWriter
 * In plain words: Does one job of the story: platform administrator creates a tenant and invites its first administrator (phase 1). In short: write one row per change (change, who, when, why) chained to the previous row: the hash covers the previous hash and the row, signed with HmacSigner.sign. Append only.
 * @dependencies TenantHistoryRepository.lastHash (ST-TNT01-002-BE-10); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantHistoryWriter {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-09
   * In plain words: write one row per change (change, who, when, why) chained to the previous row: the hash covers the previous hash and the row, signed with HmacSigner.sign. Append only.
   * @dependencies TenantHistoryRepository.lastHash (ST-TNT01-002-BE-10); HmacSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-06)
   */
  append(): void {
    // TODO: Write one row per change (change, who, when, why) chained to the previous row: the hash
    //       covers the previous hash and the row, signed with HmacSigner.sign. Append only.
  }
}
