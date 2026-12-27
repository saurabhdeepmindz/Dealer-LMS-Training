/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/lesson-progress.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-004-BE-01
 * @story US-CUS03-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-004-BE-01 | US-CUS03-004 | none | criteria none of its own (platform controls apply)
 * @class LessonProgressService
 * @owasp A04 AC-SEC-CUS-06-05
 * @owasp A04 AC-SEC-CUS-06-06
 * Control (A04): A repeated save has no second effect [Reuse IdempotencyInterceptor (LLD-EPIC-PLT-01)]
 * Control (A04): A seen tip cannot be changed to an invalid state [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform keeps a skipped tip 'not seen' and completes a stage only when every tip is seen. In short: TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number against the lesson (422 naming the field, nothing saved).
 * @dependencies TipStepPolicy.assertStep (ST-CUS03-004-BE-03); TipStateRepository.find (ST-CUS03-004-BE-04); TipStateRepository.upsert (ST-CUS03-004-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageProgressService.refresh (ST-CUS03-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonProgressService {

  /**
   * @story US-CUS03-004  @contract none  @subtask ST-CUS03-004-BE-01
   * In plain words: TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number against the lesson (422 naming the field, nothing saved).
   * @dependencies TipStepPolicy.assertStep (ST-CUS03-004-BE-03); TipStateRepository.find (ST-CUS03-004-BE-04); TipStateRepository.upsert (ST-CUS03-004-BE-04); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); StageProgressService.refresh (ST-CUS03-002-BE-01); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
   */
  applyStep(): void {
    // TODO: 1 TipStepPolicy.assertStep checks the state (seen, skipped or done) and the tip number
    //       against the lesson (422 naming the field, nothing saved).
    // TODO: 2 The idempotency key was already handled by IdempotencyInterceptor on the save route of
    //       EPIC-CUS-02: a repeated key returns the first result and has no second effect, so the customer
    //       moves one tip only.
    // TODO: 3 Read the current tip state through TipStateRepository.find.
    // TODO: 4 Look up (from, to) in TipTransitionTable through StatusTransitionPolicy.assertAllowed:
    //       skipped to seen is allowed, seen stays seen, seen to skipped is refused and the state is
    //       unchanged (IllegalTransitionException).
    // TODO: 5 TipStateRepository.upsert writes the tip state inside the transaction of
    //       ProgressSaveService.save (TransactionHelper.run), after LaterWinsPolicy.resolve has chosen the
    //       lesson row and before StageStatePort.refresh (StageProgressService.refresh) recalculates the
    //       lesson, module and stage state.
  }
}
