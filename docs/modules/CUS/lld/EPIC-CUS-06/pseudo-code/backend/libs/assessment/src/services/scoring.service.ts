/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/scoring.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-04
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-005-BE-04 | US-CUS06-005 | none | criteria AC-SEC-CUS-14-04, AC-SEC-CUS-06-X-05
 * @class ScoringService
 * @owasp A04 AC-SEC-CUS-14-04
 * Control (A04): The score shown on screen - when the device or the request is changed by the customer : the stored result and the certificate do not change, because the score was worked out on the server. [New]
 * In plain words: Does one job of the story: platform scores the attempt once on the server and issues the certificate on a pass. In short: QuestionReaderPort.keysFor(question versions of the attempt): the only place the right option is read.
 * @dependencies QuestionReaderPort.keysFor (ST-CUS06-005-BE-06); QuizAttemptRepository.markSubmitted (ST-CUS06-007-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoringService {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-04
   * In plain words: QuestionReaderPort.keysFor(question versions of the attempt): the only place the right option is read.
   * @dependencies QuestionReaderPort.keysFor (ST-CUS06-005-BE-06); QuizAttemptRepository.markSubmitted (ST-CUS06-007-BE-07)
   */
  score(): void {
    // TODO: 1 QuestionReaderPort.keysFor(question versions of the attempt): the only place the right
    //       option is read.
    // TODO: 2 Count answers equal to the key; skipped and empty count as wrong.
    // TODO: 3 Return correct, wrong, skipped, total. The result is written once by
    //       QuizAttemptRepository.markSubmitted (update only where status is SUBMITTED, control: no other
    //       route writes the score).
  }
}
