/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/controllers/programme/stage-completion.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-006-BE-01
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind controller
 */

/**
 * Class RTM: ST-CUS03-006-BE-01 | US-CUS03-006 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionController
 * @owasp A01 AC-SEC-CUS-08-02
 * Control (A01): Another customer's progress or another tenant's stage returns nothing [Reuse RouteGuard, BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-PRG-06. It reads the checked input, calls the service and answers through the transformer. It holds no business rule.
 * @dependencies StageCompletionService.summary (ST-CUS03-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletionController {

  /**
   * @story US-CUS03-006  @contract API-PRG-06  @subtask ST-CUS03-006-BE-01
   * In plain words: guards run first; the stage id of the path is checked by StrictValidationPipe.
   * @dependencies StageCompletionService.summary (ST-CUS03-006-BE-04); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
   */
  getCompletion(): void {
    // TODO: 1 Guards run first; the stage id of the path is checked by StrictValidationPipe.
    // TODO: 2 One call to StageCompletionService.summary (read) or complete (when the last tip was
    //       just seen, called by the save, not by this route).
    // TODO: 3 The customer id comes from the session: another customer's progress or another tenant's
    //       stage returns nothing.
  }
}
