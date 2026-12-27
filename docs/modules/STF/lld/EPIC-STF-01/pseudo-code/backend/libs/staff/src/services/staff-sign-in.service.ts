/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-sign-in.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-04
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-001-BE-04 | US-STF01-001 | none | criteria AC-SEC-STF01-25-07, AC-SEC-STF01-41-01, AC-SEC-STF01-41-04
 * @class StaffSignInService
 * @owasp A09 AC-SEC-STF01-25-07
 * Control (A09): Every sign-in outcome is audited with who, when and result, never the password [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: staff sign in with user name and password (phase 1). In short: SignInScopeResolver.resolve (platform or tenant, and the tenant).
 * @dependencies SignInScopeResolver.resolve (ST-STF01-001-BE-05); LockoutPolicy.isLocked (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); LockoutPolicy.recordFailure (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); LockoutPolicy.unlock (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); TenantStateReader.stateOf (other epic or framework); SecondStepCheck.isRequired (LLD-EPIC-PLT-01, ST-PLT01-009-BE-09); StaffSessionIssuer.issue (ST-STF01-001-BE-08); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffSignInService {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-04
   * In plain words: SignInScopeResolver.resolve (platform or tenant, and the tenant).
   * @dependencies SignInScopeResolver.resolve (ST-STF01-001-BE-05); LockoutPolicy.isLocked (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); LockoutPolicy.recordFailure (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); LockoutPolicy.unlock (LLD-EPIC-PLT-01, ST-PLT01-009-BE-01); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11); TenantStateReader.stateOf (other epic or framework); SecondStepCheck.isRequired (LLD-EPIC-PLT-01, ST-PLT01-009-BE-09); StaffSessionIssuer.issue (ST-STF01-001-BE-08)
   */
  signIn(): void {
    // TODO: 1 SignInScopeResolver.resolve (platform or tenant, and the tenant).
    // TODO: 2 LockoutPolicy.isLocked first: a locked account answers 423 whatever the password.
    // TODO: 3 StaffCredentialChecker.check.
    // TODO: 4 On a miss or a deactivated user: NeutralAnswerPolicy.respond (same answer, same delay),
    //       LockoutPolicy.recordFailure, recordOutcome.
    // TODO: 5 After a right password: refuse a suspended or offboarded tenant (403).
    // TODO: 6 PasswordAgePolicy.isExpired: set passwordExpired and issue no session.
    // TODO: 7 SecondStepCheck.isRequired(role): FirstStepProofService.issue, else
    //       StaffSessionIssuer.issue.
    // TODO: 8 LockoutPolicy.unlock (clears the count) and recordOutcome.
  }

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-04
   * In plain words: write one audit entry per outcome (success, failed, locked, expired, suspended) with who, when and result, never the password; failures also go to SecurityEventEmitter.emit.
   * @dependencies AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
   */
  recordOutcome(): void {
    // TODO: Write one audit entry per outcome (success, failed, locked, expired, suspended) with who,
    //       when and result, never the password; failures also go to SecurityEventEmitter.emit.
  }
}
