/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-session.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-005-BE-05
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS01-005-BE-05 | US-CUS01-005 | API-AUTH-03 | criteria AC-SEC-CUS-04-04, AC-SEC-CUS-04-06, AC-SEC-CUS-04-11
 * @class CustomerSessionService
 * @owasp A01 AC-SEC-CUS-04-11
 * @owasp A07 AC-SEC-CUS-04-04
 * @owasp A07 AC-SEC-CUS-04-06
 * Control (A01): A staff access token sent to a customer route is refused because the audiences differ [Reuse AccessTokenService.issue (LLD-EPIC-PLT-01)]
 * Control (A07): Cookies are http-only, secure and same-site and a new session value is issued; an old one no longer works [Reuse SessionCookieWriter.write (LLD-EPIC-PLT-01)]
 * Control (A07): An ended session (idle, longest time, exit) is revoked, removed from the active list and audited [Reuse SessionEnd.end (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform checks the code and starts the customer session. In short: SessionService.issue with owner = customer, audience customer-api (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device kind from the registration.
 * @dependencies SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); SecurityConfig.cookie (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionCookieWriter.clear (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerSessionService {

  /**
   * @story US-CUS01-005  @contract API-AUTH-03  @subtask ST-CUS01-005-BE-05
   * In plain words: SessionService.issue with owner = customer, audience customer-api (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device kind from the registration.
   * @dependencies SessionService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); AccessTokenService.issue (LLD-EPIC-PLT-01, ST-PLT01-010-BE-01); SessionCookieWriter.write (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); SecurityConfig.cookie (LLD-EPIC-PLT-01, ST-PLT01-014-BE-01)
   */
  start(): void {
    // TODO: 1 SessionService.issue with owner = customer, audience customer-api
    //       (AccessTokenService.issue: a staff token never opens a customer route and the reverse), device
    //       kind from the registration.
    // TODO: 2 A new session value every time (the old one no longer works).
    // TODO: 3 SessionCookieWriter.write: http-only, secure, same-site flags from SecurityConfig.
    // TODO: 4 Return the idle and notice seconds from SessionSettingsProvider (EPIC-CUS-02).
  }

  /**
   * @story US-CUS01-005  @contract API-AUTH-03  @subtask ST-CUS01-005-BE-05
   * In plain words: SessionEnd.end(target, reason) revokes the session, removes it from the active list and writes the audit entry in one transaction (reasons: exit, idle, longest time, administrator).
   * @dependencies SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionCookieWriter.clear (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
   */
  end(): void {
    // TODO: 1 SessionEnd.end(target, reason) revokes the session, removes it from the active list and
    //       writes the audit entry in one transaction (reasons: exit, idle, longest time, administrator).
    // TODO: 2 SessionCookieWriter.clear on the answer.
    // TODO: 3 The log line holds no name or number (LogMasker).
  }
}
