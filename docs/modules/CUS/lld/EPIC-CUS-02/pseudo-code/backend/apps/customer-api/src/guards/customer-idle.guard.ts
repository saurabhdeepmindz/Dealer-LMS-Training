/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/guards/customer-idle.guard.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-003-BE-02
 * @story US-CUS02-003
 * @contract all signed-in routes
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS02-003-BE-02 | US-CUS02-003 | all signed-in routes | criteria AC-SEC-CUS-21-01, AC-SEC-CUS-21-04
 * @class CustomerIdleGuard
 * @owasp A04 AC-SEC-CUS-21-04
 * @owasp A07 AC-SEC-CUS-21-01
 * Control (A04): If the session service fails during the idle check the request is refused, never allowed [Reuse FailClosedRunner.run (LLD-EPIC-PLT-01)]
 * Control (A07): A session idle past the limit is refused on any request even if the kiosk timer did not run [Reuse SessionService.validate (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform ends a quiet session on its own and renews the token. In short: runs inside FailClosedRunner.run: if the session service or the settings cannot answer, the request is refused, never allowed.
 * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); CustomerSessionService.end (other epic or framework); SessionService.touch (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerIdleGuard {

  /**
   * @story US-CUS02-003  @contract all signed-in routes  @subtask ST-CUS02-003-BE-02
   * In plain words: runs inside FailClosedRunner.run: if the session service or the settings cannot answer, the request is refused, never allowed.
   * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); CustomerSessionService.end (other epic or framework); SessionService.touch (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionService.validate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02)
   */
  canActivate(): void {
    // TODO: 1 Runs inside FailClosedRunner.run: if the session service or the settings cannot answer,
    //       the request is refused, never allowed.
    // TODO: 2 IdleSessionPolicy.assertActive(session): the last activity is compared with the limit on
    //       every request, so the limit does not depend on the browser timer.
    // TODO: 3 Past the limit: CustomerSessionService.end(reason idle) and SessionExpiredException
    //       (401).
    // TODO: 4 Otherwise SessionService.touch records the request as use.
  }
}
