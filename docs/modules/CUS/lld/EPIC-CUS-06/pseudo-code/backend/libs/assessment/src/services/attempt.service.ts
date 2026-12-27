/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-004-BE-04
 * @story US-CUS06-004
 * @contract none
 * @slice 4  @action extend  @kind service
 */

/**
 * Class RTM: ST-CUS06-004-BE-04 | US-CUS06-004 | none | criteria AC-SEC-CUS-12-02, AC-SEC-CUS-12-03, AC-SEC-CUS-12-06
 * @class AttemptService
 * @owasp A01 AC-SEC-CUS-12-03
 * Control (A01): A signed-in customer - when they save an answer for a questionId that is not part of the attempt : it is refused and nothing is saved. [New]
 * In plain words: Does one job of the story: platform saves or skips one answer as soon as it is given. In short: QuizAttemptRepository.findOwned (another customer's attempt gives 404, control).
 * @dependencies QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAnswerRepository.upsert (ST-CUS06-007-BE-08); AttemptTransitions.table (ST-CUS06-007-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptService {

  /**
   * @story US-CUS06-004  @contract none  @subtask ST-CUS06-004-BE-04
   * In plain words: QuizAttemptRepository.findOwned (another customer's attempt gives 404, control).
   * @dependencies QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAnswerRepository.upsert (ST-CUS06-007-BE-08); AttemptTransitions.table (ST-CUS06-007-BE-11)
   */
  saveAnswer(): void {
    // TODO: 1 QuizAttemptRepository.findOwned (another customer's attempt gives 404, control).
    // TODO: 2 StatusTransitionPolicy.assertAllowed is not used for a move here, but the attempt must
    //       be IN_PROGRESS: otherwise AttemptClosedException 409 and the stored answers stay unchanged
    //       (control).
    // TODO: 3 QuizAnswerRepository.upsert; a question that is not a row of this attempt gives
    //       QuestionNotInAttemptException 404 (control).
    // TODO: 4 Return the saved state; no right or wrong message.
  }
}
