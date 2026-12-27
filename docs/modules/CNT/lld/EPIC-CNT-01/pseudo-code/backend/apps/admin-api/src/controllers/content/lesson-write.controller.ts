/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/lesson-write.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-10
 * @story US-CNT01-003
 * @contract API-CNT-06, API-CNT-08
 * @slice 3  @action new  @kind controller
 */

/**
 * Class RTM: ST-CNT01-003-BE-10 | US-CNT01-003 | API-CNT-06, API-CNT-08 | criteria AC-SEC-CNT01-28-01, AC-SEC-CNT01-28-04, AC-SEC-CNT01-28-09
 * @class LessonWriteController
 * @owasp A01 AC-SEC-CNT01-28-01
 * @owasp A03 AC-SEC-CNT01-28-04
 * @owasp A05 AC-SEC-CNT01-28-09
 * Control (A01): A caller without the content role cannot open, save a lesson or ask for a picture upload [Reuse RouteGuard.canActivate with RequirePermission.forRoute (LLD-EPIC-PLT-01)]
 * Control (A03): A field that is too long, of the wrong type or out of range is refused naming the field [Reuse StrictValidationPipe.transform (LLD-EPIC-PLT-01)]
 * Control (A05): After a failure the editor gets the standard body without stack, path or library names [Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-CNT-06, API-CNT-08. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonWriteController {

  /**
   * @story US-CNT01-003  @contract API-CNT-06, API-CNT-08  @subtask ST-CNT01-003-BE-10
   * In plain words: role check (role check; picture upload is refused for the same role in slice 5).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
   */
  create(): void {
    // TODO: 1 Role check (role check; picture upload is refused for the same role in slice 5).
    // TODO: 2 StrictValidationPipe refuses a title over 60, a text under 20 or over 5000, a wrong type
    //       (field named in the answer).
    // TODO: 3 Idempotency-Key required.
    // TODO: 4 Any failure goes to StandardErrorFilter (no stack, path or library name).
  }

  /**
   * @story US-CNT01-003  @contract API-CNT-06, API-CNT-08  @subtask ST-CNT01-003-BE-10
   * In plain words: role check (role check; picture upload is refused for the same role in slice 5).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); IdempotencyInterceptor.intercept (LLD-EPIC-PLT-01, ST-PLT01-005-BE-03); StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06)
   */
  save(): void {
    // TODO: 1 Role check (role check; picture upload is refused for the same role in slice 5).
    // TODO: 2 StrictValidationPipe refuses a title over 60, a text under 20 or over 5000, a wrong type
    //       (field named in the answer).
    // TODO: 3 Idempotency-Key required.
    // TODO: 4 Any failure goes to StandardErrorFilter (no stack, path or library name).
  }
}
