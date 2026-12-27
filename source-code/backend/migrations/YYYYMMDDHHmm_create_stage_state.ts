/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_stage_state.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-002-BE-09
 * @story US-CUS03-002
 * @contract none
 * @slice 2  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS03-002-BE-09 | US-CUS03-002 | none | criteria none of its own (platform controls apply)
 * @class CreateStageStateMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateStageStateMigration {

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-09
   * In plain words: create table stage_state with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table stage_state with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
    // TODO: Columns of stage_state: id, tenant_id, customer_id, stage_id, state (locked, open, done),
    //       done_at, updated_at
  }

  /**
   * @story US-CUS03-002  @contract none  @subtask ST-CUS03-002-BE-09
   * In plain words: drop stage_state in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop stage_state in reverse order of creation (policy first, then table).
  }
}
