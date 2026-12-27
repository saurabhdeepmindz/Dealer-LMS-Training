/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/controllers/programme/progress.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-004-BE-01
 * @story US-CUS02-004
 * @contract API-PRG-02
 * @slice 4  @action new  @kind controller
 */

/**
 * Class RTM: ST-CUS02-004-BE-01 | US-CUS02-004 | API-PRG-02 | criteria AC-SEC-CUS-02-X-01
 * @class ProgressController
 * @owasp A01 AC-SEC-CUS-02-X-01
 * Control (A01): Progress read without a valid session is refused and logged [Reuse SessionGuard.canActivate (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-02. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ProgressService.read (ST-CUS02-004-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressController {

  /**
   * @story US-CUS02-004  @contract API-PRG-02  @subtask ST-CUS02-004-BE-01
   * In plain words: signed-in route (SessionGuard, RouteGuard, CustomerIdleGuard).
   * @dependencies SessionGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-010-BE-08); NoStoreInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-011-BE-05); ProgressService.read (ST-CUS02-004-BE-03)
   */
  read(): void {
    // TODO: 1 Signed-in route (SessionGuard, RouteGuard, CustomerIdleGuard).
    // TODO: 2 No customer id in the path or query: the customer is the caller.
    // TODO: 3 ProgressService.read.
    // TODO: 4 ProgressTransformer: NoStoreInterceptor marks it not cacheable.
  }
}
