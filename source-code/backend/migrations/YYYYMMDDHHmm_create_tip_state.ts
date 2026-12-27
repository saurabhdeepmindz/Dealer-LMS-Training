/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_tip_state.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-004-BE-06
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS03-004-BE-06 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class CreateTipStateMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTipStateMigration {

  /**
   * @story US-CUS03-004  @contract none  @subtask ST-CUS03-004-BE-06
   * In plain words: create table tip_state with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table tip_state with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
    // TODO: Columns of tip_state: id, tenant_id, customer_id, lesson_id, tip_index, state (seen,
    //       skipped), updated_at
  }

  /**
   * @story US-CUS03-004  @contract none  @subtask ST-CUS03-004-BE-06
   * In plain words: drop tip_state in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop tip_state in reverse order of creation (policy first, then table).
  }
}
