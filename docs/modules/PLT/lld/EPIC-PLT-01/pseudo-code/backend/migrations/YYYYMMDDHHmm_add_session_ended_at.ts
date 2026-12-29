/**
 * @lld EPIC-PLT-01 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_session_ended_at.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT01-010-BE-13
 * @story US-PLT01-010
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddSessionEndedAtMigration
 * In plain words: Records when a session ended, so that old sessions can be removed.
 */
export class AddSessionEndedAtMigration {
  /**
   * @story US-PLT01-010  @contract none  @subtask ST-PLT01-010-BE-13
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: ALTER TABLE session ADD ended_at timestamptz; for rows already revoked or used set it to last_seen_at.
    // TODO: Give the jobs role select, update and delete on session with a policy for it, as in 202612271146.
  }

  /**
   * @story US-PLT01-010  @contract none  @subtask ST-PLT01-010-BE-13
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Revoke, drop the policy, drop the column.
  }
}
