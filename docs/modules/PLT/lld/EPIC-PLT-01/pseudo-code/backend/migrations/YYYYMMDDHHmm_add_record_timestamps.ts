/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_record_timestamps.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT01-001-BE-19
 * @story US-PLT01-001
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddRecordTimestampsMigration
 * In plain words: Gives every changeable table created_at and updated_at.
 */
export class AddRecordTimestampsMigration {
  /**
   * @story US-PLT01-001  @contract none  @subtask ST-PLT01-001-BE-19
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: Add created_at and updated_at (timestamptz NOT NULL DEFAULT now(), only where absent) to: customer,
    // TODO:   registration, one_time_code, consent_record, session, sign_in_attempt_state, second_step_secret, reset_link,
    // TODO:   outbox_entry, progress, stage_state, tip_state, quiz_attempt, quiz_answer, certificate, certificate_file,
    // TODO:   certificate_serial_counter.
    // TODO: One trigger function sets updated_at on every UPDATE; attach it to the same tables.
  }

  /**
   * @story US-PLT01-001  @contract none  @subtask ST-PLT01-001-BE-19
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the triggers, the function, then only the columns this migration added.
  }
}
