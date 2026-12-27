/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/apps/admin-api/src/controllers/content/lesson.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-002-BE-08
 * @story US-CNT01-002
 * @contract API-CNT-05, API-CNT-07
 * @slice 2  @action new  @kind controller
 */

/**
 * Class RTM: ST-CNT01-002-BE-08 | US-CNT01-002 | API-CNT-05, API-CNT-07 | criteria AC-SEC-CNT01-27-01
 * @class LessonController
 * In plain words: Thin door for API-CNT-05, API-CNT-07. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); LessonListPolicy.assertPage (ST-CNT01-002-BE-07); LessonQuery.list (ST-CNT01-002-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonController {

  /**
   * @story US-CNT01-002  @contract API-CNT-05, API-CNT-07  @subtask ST-CNT01-002-BE-08
   * In plain words: role check as slice 1 (role check).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); RateLimitGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-007-BE-02); LessonListPolicy.assertPage (ST-CNT01-002-BE-07); LessonQuery.list (ST-CNT01-002-BE-06)
   */
  list(): void {
    // TODO: 1 Role check as slice 1 (role check).
    // TODO: 2 LessonListPolicy.assertPage (page size at most 100, limit), assertSort and assertFilter
    //       (list of allowed names).
    // TODO: 3 LessonQuery.list.
    // TODO: 4 Answer with LessonTransformer.toListItem.
  }

  /**
   * @story US-CNT01-002  @contract API-CNT-05, API-CNT-07  @subtask ST-CNT01-002-BE-08
   * In plain words: route: GET /api/admin/v1/content/lessons (contract API-CNT-05).
   * @dependencies none
   */
  open(): void {
    // TODO: Route: GET /api/admin/v1/content/lessons (contract API-CNT-05).
    // TODO: Refusals the contract names: 400 BAD_REQUEST; 401 UNAUTHORIZED; 403 FORBIDDEN; 404
    //       NOT_FOUND; 422 VALIDATION_FAILED; 429 RATE_LIMITED.
    // TODO: Call the service of the story; do no work here.
  }
}
