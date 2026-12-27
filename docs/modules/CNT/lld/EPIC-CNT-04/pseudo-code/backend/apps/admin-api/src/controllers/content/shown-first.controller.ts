/**
 * @lld EPIC-CNT-04 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-04/LLD-EPIC-CNT-04-answer-videos-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-04/pseudo-code/backend/apps/admin-api/src/controllers/content/shown-first.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT04-004-BE-04
 * @story US-CNT04-004
 * @contract API-CNT-29
 * @slice 4  @action new  @kind controller
 */

/**
 * Class RTM: ST-CNT04-004-BE-04 | US-CNT04-004 | API-CNT-29 | criteria AC-SEC-CNT04-48-02
 * @class ShownFirstController
 * In plain words: Thin door for API-CNT-29. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ShownFirstService.replace (ST-CNT04-004-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShownFirstController {

  /**
   * @story US-CNT04-004  @contract API-CNT-29  @subtask ST-CNT04-004-BE-04
   * In plain words: role check (role check).
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01); ShownFirstService.replace (ST-CNT04-004-BE-03)
   */
  replace(): void {
    // TODO: 1 Role check (role check).
    // TODO: 2 StrictValidationPipe: at most 8 ids, no repeat.
    // TODO: 3 ShownFirstService.replace.
  }
}
