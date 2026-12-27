/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_limit_change_request.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-008-BE-06
 * @story US-TNT02-008
 * @contract none
 * @slice 8  @action new  @kind migration
 */

/**
 * Class RTM: ST-TNT02-008-BE-06 | US-TNT02-008 | none | criteria none of its own (platform controls apply)
 * @class CreateLimitChangeRequestMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateLimitChangeRequestMigration {

  /**
   * @story US-TNT02-008  @contract none  @subtask ST-TNT02-008-BE-06
   * In plain words: create table limit_change_request with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table limit_change_request with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
    // TODO: Columns of limit_change_request: id, tenant_id, requested_by, capability,
    //       requested_amount, reason (limited length), created_at
  }

  /**
   * @story US-TNT02-008  @contract none  @subtask ST-TNT02-008-BE-06
   * In plain words: drop limit_change_request in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop limit_change_request in reverse order of creation (policy first, then table).
  }
}
