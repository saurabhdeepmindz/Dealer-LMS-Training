/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-session-issuer.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-001-BE-08
 * @story US-STF01-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-001-BE-08 | US-STF01-001 | none | criteria AC-SEC-STF01-41-03, AC-SEC-STF01-41-05
 * @class StaffSessionIssuer
 * @owasp A01 AC-SEC-STF01-41-03
 * Control (A01): A staff token never opens a customer route and the other way round [Reuse SessionService, AccessTokenService (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: staff sign in with user name and password (phase 1). In short: SessionService.issue with the staff audience, the role and the tenant read from the stored user (never from the request).
 * @dependencies SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffSessionIssuer {

  /**
   * @story US-STF01-001  @contract none  @subtask ST-STF01-001-BE-08
   * In plain words: SessionService.issue with the staff audience, the role and the tenant read from the stored user (never from the request).
   * @dependencies SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01)
   */
  issue(): void {
    // TODO: 1 SessionService.issue with the staff audience, the role and the tenant read from the
    //       stored user (never from the request).
    // TODO: 2 SessionCookieWriter.write (secure, http-only, same-site from SecurityConfig).
  }
}
