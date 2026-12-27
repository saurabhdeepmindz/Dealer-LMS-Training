/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tenant_history.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-14
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT01-002-BE-14 | US-TNT01-002 | none | criteria none of its own (platform controls apply)
 * @class CreateTenantHistoryMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantHistoryMigration {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-14
   * In plain words: create table tenant_history with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tenant_history with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of tenant_history: id, tenant_id (key), change, from_state, to_state, by_user,
    //       reason, at, prev_hash, hash
  }

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-14
   * In plain words: drop tenant_history in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tenant_history in reverse order of creation (policy first, then table).
  }
}
