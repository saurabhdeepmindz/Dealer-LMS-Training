/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/policies/administrator-floor.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-008-BE-04
 * @story US-STF01-008
 * @contract none
 * @slice 8  @action new  @kind policy
 */

/**
 * Class RTM: ST-STF01-008-BE-04 | US-STF01-008 | none | criteria AC-SEC-STF01-39-06
 * @class AdministratorFloorPolicy
 * @owasp A04 AC-SEC-STF01-39-06
 * Control (A04): Two administrators removing each other at once leave at least one [Reuse TransactionHelper (LLD-EPIC-PLT-01)]
 * In plain words: Keeps at least one active tenant administrator and stops self-removal.
 * @dependencies StaffUserRepository.lockAdministrators (ST-STF01-001-BE-11); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); SelfRemovalException (ST-STF01-008-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AdministratorFloorPolicy {

  /**
   * @story US-STF01-008  @contract none  @subtask ST-STF01-008-BE-04
   * In plain words: inside the transaction, StaffUserRepository.lockAdministrators(tenant) takes a row lock; count the active Tenant Administrators; refuse when the target is the last one, so two ...
   * @dependencies StaffUserRepository.lockAdministrators (ST-STF01-001-BE-11); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
   */
  assertNotLast(): void {
    // TODO: Inside the transaction, StaffUserRepository.lockAdministrators(tenant) takes a row lock;
    //       count the active Tenant Administrators; refuse when the target is the last one, so two
    //       administrators removing each other at once leave one (the second waits on the lock).
  }

  /**
   * @story US-STF01-008  @contract none  @subtask ST-STF01-008-BE-04
   * In plain words: refuses a change that a user makes to their own account
   * @dependencies SelfRemovalException (ST-STF01-008-BE-06)
   */
  assertNotSelf(): void {
    // TODO: 1 Compare the target user id with the caller id from the token; when equal throw
    //       SelfRemovalException (error code SELF_REMOVAL).
    // TODO: 2 Applies to role change and deactivate; the answer is the standard error body.
  }
}
