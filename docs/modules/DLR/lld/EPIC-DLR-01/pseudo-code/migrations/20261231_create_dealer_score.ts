/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/migrations/20261231_create_dealer_score.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-12
 * @story US-DLR01-006
 * @contract TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future)
 * @slice 6  @action new  @kind migration
 */

/**
 * Class RTM: ST-DLR01-006-BE-12 | US-DLR01-006 | TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreateDealerScoreMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateDealerScoreMigration {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-006-BE-12
   * In plain words: create table dealer_score_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table dealer_score_model with tenant_id, then TenantPolicyBuilder.apply (row-level
    //       policy).
  }

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09, TBD-DLR01-12, TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-006-BE-12
   * In plain words: drop dealer_score_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop dealer_score_model in reverse order of creation (policy first, then table).
  }
}
