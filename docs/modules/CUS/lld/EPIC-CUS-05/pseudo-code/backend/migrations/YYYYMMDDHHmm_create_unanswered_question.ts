/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/migrations/YYYYMMDDHHmm_create_unanswered_question.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-006-BE-01
 * @story US-CUS05-006
 * @contract none
 * @slice 6  @action new  @kind migration
 */

/**
 * Class RTM: ST-CUS05-006-BE-01 | US-CUS05-006 | none | criteria AC-SEC-CUS-05-X-02
 * @class CreateUnansweredQuestionMigration
 * In plain words: Creates the tables of this story with the tenant column and the row-level policy.
 * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateUnansweredQuestionMigration {

  /**
   * @story US-CUS05-006  @contract none  @subtask ST-CUS05-006-BE-01
   * In plain words: create table unanswered_question_model with tenant_id, then TenantPolicyBuilder.apply (row-level policy).
   * @dependencies TenantPolicyBuilder.apply (LLD-EPIC-PLT-01, ST-PLT01-001-BE-12)
   */
  up(): void {
    // TODO: Create table unanswered_question_model with tenant_id, then TenantPolicyBuilder.apply
    //       (row-level policy).
  }

  /**
   * @story US-CUS05-006  @contract none  @subtask ST-CUS05-006-BE-01
   * In plain words: drop unanswered_question_model in reverse order of creation (policy first, then table).
   * @dependencies none
   */
  down(): void {
    // TODO: Drop unanswered_question_model in reverse order of creation (policy first, then table).
  }
}
