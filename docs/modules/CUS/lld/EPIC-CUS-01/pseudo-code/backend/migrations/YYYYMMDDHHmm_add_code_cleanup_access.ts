/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/migrations/YYYYMMDDHHmm_add_code_cleanup_access.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-13
 * @story US-CUS01-004
 * @contract none
 * @action new  @kind migration
 */

/**
 * @class AddCodeCleanupAccessMigration
 * In plain words: Lets the clean-up job, and only it, remove old codes and unfinished registrations.
 */
export class AddCodeCleanupAccessMigration {
  /**
   * @story US-CUS01-004  @contract none  @subtask ST-CUS01-004-BE-13
   * In plain words: apply the change.
   */
  up(): void {
    // TODO: Give the jobs role select and delete on one_time_code, registration, consent_record and consent_event,
    // TODO:   each with a policy for that role (as in 202612271146).
  }

  /**
   * @story US-CUS01-004  @contract none  @subtask ST-CUS01-004-BE-13
   * In plain words: undo it in the reverse order.
   */
  down(): void {
    // TODO: Drop the policies, revoke the grants.
  }
}
