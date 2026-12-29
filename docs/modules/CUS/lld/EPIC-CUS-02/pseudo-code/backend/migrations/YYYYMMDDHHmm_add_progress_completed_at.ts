/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_progress_completed_at.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-14
 * @story US-CUS02-004
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddProgressCompletedAtMigration
 * In plain words: Keeps the time a lesson was first finished.
 */
export class AddProgressCompletedAtMigration {
  /**
   * @story US-CUS02-004  @contract none  @subtask ST-CUS02-004-BE-14
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: ALTER TABLE progress ADD completed_at timestamptz; for rows with state done set it to saved_at.
  }

  /**
   * @story US-CUS02-004  @contract none  @subtask ST-CUS02-004-BE-14
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the column.
  }
}
