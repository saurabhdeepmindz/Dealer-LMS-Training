/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/RemoveUserDialog/RemoveUserDialog.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-015-FE-04
 * @story US-STF01-015
 * @contract none
 * @slice 15  @action new  @kind component
 * @hf HF-TEN-39-users-and-roles.html  (states: invite-user, invitation-expired, only-one-administrator-left)
 */

/**
 * Class RTM: ST-STF01-015-FE-04 | US-STF01-015 | none | criteria none of its own (platform controls apply)
 * @class RemoveUserDialog
 * In plain words: Modal to remove a user and the 'only one administrator left' message (phase 2).
 * @dependencies useRemoveUser.remove (ST-STF01-015-FE-07); ConfirmDialog.render (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function RemoveUserDialog(): unknown {

  /**
   * @story US-STF01-015  @contract none  @subtask ST-STF01-015-FE-04
   * In plain words: modal to remove a user and the 'only one administrator left' message (phase 2)
   * @dependencies none
   */
  function render(): void {
    // TODO: Use the shared ConfirmDialog; second confirmation before calling useRemoveUser.remove;
    //       show the message of the error code when the server refuses.
  }

  /**
   * @story US-STF01-015  @contract none  @subtask ST-STF01-015-FE-04
   * In plain words: asks for a second confirmation; on LAST_ADMINISTRATOR or SELF_REMOVAL shows the matching message from the error code ('only one administrator left').
   * @dependencies useRemoveUser.remove (ST-STF01-015-FE-07); ConfirmDialog.render (other epic or framework)
   */
  function confirm(): void {
    // TODO: Asks for a second confirmation; on LAST_ADMINISTRATOR or SELF_REMOVAL shows the matching
    //       message from the error code ('only one administrator left').
  }
}
