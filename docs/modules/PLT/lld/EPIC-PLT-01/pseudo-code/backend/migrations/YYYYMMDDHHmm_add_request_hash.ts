/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_request_hash.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT01-005-BE-08
 * @story US-PLT01-005
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddRequestHashMigration
 * In plain words: Lets a reused key with a different request be seen.
 */
export class AddRequestHashMigration {
  /**
   * @story US-PLT01-005  @contract none  @subtask ST-PLT01-005-BE-08
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: ALTER TABLE idempotency_record ADD request_hash char(64) (empty for rows written before).
  }

  /**
   * @story US-PLT01-005  @contract none  @subtask ST-PLT01-005-BE-08
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the column.
  }
}
