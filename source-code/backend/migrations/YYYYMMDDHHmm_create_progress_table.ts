/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_progress_table.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-12
 * @story US-CUS02-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS02-004-BE-12 | US-CUS02-004 | none | criteria none of its own (platform controls apply)
 * @class CreateProgressMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateProgressMigration {

  /**
   * @story US-CUS02-004  @contract none  @subtask ST-CUS02-004-BE-12
   * In plain words: create table progress with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table progress with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of progress: id, tenant_id, customer_id, lesson_id, state (seen, skipped, done),
    //       tip_index, saved_at
  }

  /**
   * @story US-CUS02-004  @contract none  @subtask ST-CUS02-004-BE-12
   * In plain words: drop progress in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop progress in reverse order of creation (policy first, then table).
  }
}
