/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_outbox_last_error.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT01-006-BE-09
 * @story US-PLT01-006
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddOutboxLastErrorMigration
 * In plain words: Keeps why the last try of an effect failed.
 */
export class AddOutboxLastErrorMigration {
  /**
   * @story US-PLT01-006  @contract none  @subtask ST-PLT01-006-BE-09
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: ALTER TABLE outbox_entry ADD last_error varchar(500).
    // TODO: Grant the jobs role update of this column, beside the three it already has.
  }

  /**
   * @story US-PLT01-006  @contract none  @subtask ST-PLT01-006-BE-09
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Revoke the grant, drop the column.
  }
}
