/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/hooks/useUsers.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-014-FE-04
 * @story US-STF01-014
 * @contract none
 * @slice 14  @action new  @kind hook
 * @hf HF-TEN-39-users-and-roles.html  (states: main, invitation-expired, only-one-administrator-left, invite-user)
 */

/**
 * Class RTM: ST-STF01-014-FE-04 | US-STF01-014 | none | criteria none of its own (platform controls apply)
 * @class useUsers
 * In plain words: Reads the staff list and the role list (phase 2).
 * @dependencies UsersApi.list (ST-STF01-014-FE-05); UsersApi.roles (ST-STF01-014-FE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useUsers(): unknown {

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-04
   * In plain words: reads one page of users
   * @dependencies UsersApi.list (ST-STF01-014-FE-05)
   */
  function list(): void {
    // TODO: Call UsersApi.list with page, size, sort and search through the shared query client;
    //       server paged (B19, F22); return loading, error, data.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-04
   * In plain words: reads the roles
   * @dependencies UsersApi.roles (ST-STF01-014-FE-05)
   */
  function roles(): void {
    // TODO: Call UsersApi.roles (API-ACC-07); the data holds code, plain description and may-give
    //       flag.
  }
}
