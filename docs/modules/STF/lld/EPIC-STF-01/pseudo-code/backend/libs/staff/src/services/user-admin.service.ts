/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/user-admin.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-008-BE-03
 * @story US-STF01-008
 * @contract none
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-008-BE-03 | US-STF01-008 | none | criteria AC-SEC-STF01-39-02, AC-SEC-STF01-39-03, AC-SEC-STF01-39-08, AC-SEC-STF01-39-10
 * @class UserAdminService
 * @owasp A01 AC-SEC-STF01-39-02
 * @owasp A01 AC-SEC-STF01-39-03
 * @owasp A07 AC-SEC-STF01-39-08
 * @owasp A09 AC-SEC-STF01-39-10
 * Control (A01): A user id of another tenant gives the standard not-found and changes nothing [Reuse BaseModel.forTenant (LLD-EPIC-PLT-01)]
 * Control (A01): A role change applies at the next request and the entry shows who changed what [Reuse PermissionChangeRecorder, PermissionResolver (LLD-EPIC-PLT-01)]
 * Control (A07): Deactivation or role removal ends the person's sessions and lists them out [Reuse SessionEnd (LLD-EPIC-PLT-01)]
 * Control (A09): Invite, resend, role change, removal and reactivation are audited [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: tenant administrator changes a role, removes and reactivates a user (phase 1). In short: find the target through the tenant-filtered repository (another tenant's id: standard not-found).
 * @dependencies StaffUserRepository.findById (ST-STF01-001-BE-11); RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); AdministratorFloorPolicy.assertNotLast (ST-STF01-008-BE-04); StaffUserRepository.setRole (ST-STF01-001-BE-11); PermissionChangeRecorder.record (LLD-EPIC-PLT-01, ST-PLT01-001-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StaffUserRepository.setStatus (ST-STF01-001-BE-11); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UserAdminService {

  /**
   * @story US-STF01-008  @contract none  @subtask ST-STF01-008-BE-03
   * In plain words: find the target through the tenant-filtered repository (another tenant's id: standard not-found).
   * @dependencies StaffUserRepository.findById (ST-STF01-001-BE-11); RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); AdministratorFloorPolicy.assertNotLast (ST-STF01-008-BE-04); StaffUserRepository.setRole (ST-STF01-001-BE-11); PermissionChangeRecorder.record (LLD-EPIC-PLT-01, ST-PLT01-001-BE-07); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  changeRole(): void {
    // TODO: 1 Find the target through the tenant-filtered repository (another tenant's id: standard
    //       not-found).
    // TODO: 2 RoleLevelPolicy.assertMayGrant.
    // TODO: 3 In one transaction (TransactionHelper.run): AdministratorFloorPolicy.assertNotLast and
    //       assertNotSelf (locks the tenant's administrator rows), StaffUserRepository.setRole,
    //       PermissionChangeRecorder.record(old, new), AuditWriter.record.
    // TODO: 4 The new rights apply at the next request because PermissionResolver reads the role every
    //       request.
    // TODO: 5 A role removal ends the sessions (as in deactivate).
  }

  /**
   * @story US-STF01-008  @contract none  @subtask ST-STF01-008-BE-03
   * In plain words: same lookup and floor checks as changeRole.
   * @dependencies AdministratorFloorPolicy.assertNotLast (ST-STF01-008-BE-04); StaffUserRepository.setStatus (ST-STF01-001-BE-11); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  deactivate(): void {
    // TODO: 1 Same lookup and floor checks as changeRole.
    // TODO: 2 In one transaction: StaffUserRepository.setStatus(Deactivated), AuditWriter.record.
    // TODO: 3 SessionEnd.end(user, 'deactivated') ends every session of the person and removes them
    //       from the active list.
    // TODO: 4 A repeat with the same Idempotency-Key returns the first answer.
  }

  /**
   * @story US-STF01-008  @contract none  @subtask ST-STF01-008-BE-03
   * In plain words: find the Deactivated user of the tenant; set Active; audit entry. The person signs in again; no session is created.
   * @dependencies StaffUserRepository.setStatus (ST-STF01-001-BE-11); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  reactivate(): void {
    // TODO: Find the Deactivated user of the tenant; set Active; audit entry. The person signs in
    //       again; no session is created.
  }
}
