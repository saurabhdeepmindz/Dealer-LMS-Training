/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/components/ChangeRoleDialog/ChangeRoleDialog.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-015-FE-03
 * @story US-STF01-015
 * @contract none
 * @slice 15  @action new  @kind component
 * @hf HF-TEN-39-users-and-roles.html  (states: invite-user, invitation-expired, only-one-administrator-left)
 */

/**
 * Class RTM: ST-STF01-015-FE-03 | US-STF01-015 | none | criteria none of its own (platform controls apply)
 * @class ChangeRoleDialog
 * In plain words: Change role panel (not drawn, TBD-STF01-06; phase 2).
 * @dependencies RoleLevelPolicy (ST-STF01-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function ChangeRoleDialog(): unknown {

  /**
   * @story US-STF01-015  @contract none  @subtask ST-STF01-015-FE-03
   * In plain words: draws the change-role panel
   * @dependencies RoleLevelPolicy (ST-STF01-005-BE-04)
   */
  function render(): void {
    // TODO: Show the role list from the assignable roles; the chosen role is only a suggestion to the
    //       server (RoleLevelPolicy decides). Not drawn yet: use the ConfirmDialog look (suggested).
  }

  /**
   * @story US-STF01-015  @contract none  @subtask ST-STF01-015-FE-03
   * In plain words: sends the new role
   * @dependencies none
   */
  function submit(): void {
    // TODO: Call useChangeRole.change with a new Idempotency-Key; on LAST_ADMINISTRATOR or
    //       SELF_REMOVAL show the message of the error code; on success refresh the list.
  }
}
