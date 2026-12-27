/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_fallback_review.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-008-BE-01
 * @story US-CUS05-008
 * @contract none
 * @slice 8  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS05-008-BE-01 | US-CUS05-008 | none | criteria AC-SEC-CUS-05-X-03
 * @class CreateFallbackReviewMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateFallbackReviewMigration {

  /**
   * @story US-CUS05-008  @contract none  @subtask ST-CUS05-008-BE-01
   * In plain words: create table fallback_review_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table fallback_review_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CUS05-008  @contract none  @subtask ST-CUS05-008-BE-01
   * In plain words: drop fallback_review_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop fallback_review_model in reverse order of creation (policy first, then table).
  }
}
