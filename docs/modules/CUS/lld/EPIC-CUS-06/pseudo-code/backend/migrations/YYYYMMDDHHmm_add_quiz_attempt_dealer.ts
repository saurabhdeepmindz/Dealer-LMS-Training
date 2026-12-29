/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_quiz_attempt_dealer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-21
 * @story US-CUS06-007
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddQuizAttemptDealerMigration
 * In plain words: Records the dealer of an attempt, for dealer reports.
 */
export class AddQuizAttemptDealerMigration {
  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-21
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: ALTER TABLE quiz_attempt ADD dealer_id uuid (empty for rows written before).
    // TODO: Index on (tenant_id, dealer_id, started_at). The key to dealer comes with the dealer table (EPIC-TEN-02).
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-21
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the index, then the column.
  }
}
