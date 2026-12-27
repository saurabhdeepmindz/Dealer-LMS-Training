/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/identity/session-end.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-002-BE-01
 * @story US-CUS02-002
 * @contract API-AUTH-05
 * @slice 2  @action new  @kind controller
 */

/**
 * Class RTM: ST-CUS02-002-BE-01 | US-CUS02-002 | API-AUTH-05 | criteria AC-SEC-CUS-20-01, AC-SEC-CUS-20-03, AC-SEC-CUS-22-02
 * @class SessionEndController
 * @owasp A04 AC-SEC-CUS-20-03
 * @owasp A07 AC-SEC-CUS-20-01
 * @owasp A07 AC-SEC-CUS-22-02
 * Control (A04): Exit sent twice has no second effect and the customer still sees the ended result [Reuse IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01)]
 * Control (A07): After exit the same access or refresh value is refused and an audit entry for the end exists [Reuse SessionEnd.end (LLD-EPIC-PLT-01)]
 * Control (A07): A revoked token used from another device is refused; signing in again issues a new session value [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-AUTH-05. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); CustomerSessionService.end (other epic or framework); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionCookieWriter.clear (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionEndController {

  /**
   * @story US-CUS02-002  @contract API-AUTH-05  @subtask ST-CUS02-002-BE-01
   * In plain words: signed-in route (SessionGuard, RouteGuard).
   * @dependencies SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); CustomerSessionService.end (other epic or framework); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); SessionCookieWriter.clear (LLD-EPIC-PLT-01, ST-PLT01-010-BE-07)
   */
  end(): void {
    // TODO: 1 Signed-in route (SessionGuard, RouteGuard).
    // TODO: 2 IdempotencyInterceptor: a double tap or retry with the same key has no second effect and
    //       the customer still sees the ended result.
    // TODO: 3 CustomerSessionService.end(session, reason exit) of LLD-EPIC-CUS-01: SessionEnd.end
    //       revokes the session and its family, removes it from the active list and writes the audit entry
    //       in one transaction.
    // TODO: 4 SessionCookieWriter.clear on the answer; 204 no body.
    // TODO: 5 The end never touches a progress row: progress was saved by the screen before the call.
    // TODO: 6 A later call with the old access or refresh value is refused (SessionGuard), also from
    //       another device.
  }
}
