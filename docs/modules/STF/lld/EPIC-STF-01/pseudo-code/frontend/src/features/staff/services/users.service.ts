/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/frontend/src/features/staff/services/users.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-014-FE-05
 * @story US-STF01-014
 * @contract none
 * @slice 14  @action new  @kind api
 * @hf HF-TEN-39-users-and-roles.html  (states: main, invitation-expired, only-one-administrator-left, invite-user)
 */

/**
 * Class RTM: ST-STF01-014-FE-05 | US-STF01-014 | none | criteria none of its own (platform controls apply)
 * @class UsersApi
 * In plain words: The calls of the users and roles screens (phase 2).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsersApi {

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-01
   * @dependencies none
   */
  list(): void {
    // TODO: GET users with page, size, sort, search through the shared api client.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-07
   * @dependencies none
   */
  roles(): void {
    // TODO: GET the role list.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-02
   * @dependencies none
   */
  invite(): void {
    // TODO: POST name, e-mail, role with Idempotency-Key.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-03
   * @dependencies none
   */
  resend(): void {
    // TODO: POST resend for one user id with Idempotency-Key.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-04
   * @dependencies none
   */
  changeRole(): void {
    // TODO: PUT the new role for one user id with Idempotency-Key.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-05
   * @dependencies none
   */
  deactivate(): void {
    // TODO: POST deactivate for one user id with Idempotency-Key.
  }

  /**
   * @story US-STF01-014  @contract none  @subtask ST-STF01-014-FE-05
   * In plain words: calls API-ACC-06
   * @dependencies none
   */
  reactivate(): void {
    // TODO: POST reactivate for one user id with Idempotency-Key; no screen uses it yet
    //       (TBD-STF01-06).
  }
}
