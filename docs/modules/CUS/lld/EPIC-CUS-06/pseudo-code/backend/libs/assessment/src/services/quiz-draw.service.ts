/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/quiz-draw.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-002-BE-02
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-002-BE-02 | US-CUS06-002 | none | criteria AC-SEC-CUS-11-03, AC-SEC-CUS-15-01
 * @class QuizDrawService
 * @owasp A04 AC-SEC-CUS-15-01
 * Control (A04): The tenant has set a limit of tries and it is reached - when the customer calls API-ASM-02 directly : it is refused with the conflict error and no attempt is created. [New]
 * In plain words: Does one job of the story: platform draws the questions and starts an attempt. In short: AssessmentSettingsReader.read.
 * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); RetryPolicy.assertTriesLeft (ST-CUS06-007-BE-15); QuestionReaderPort.drawable (ST-CUS06-005-BE-06); QuestionPicker.pick (ST-CUS06-002-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizDrawService {

  /**
   * @story US-CUS06-002  @contract none  @subtask ST-CUS06-002-BE-02
   * In plain words: AssessmentSettingsReader.read.
   * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); RetryPolicy.assertTriesLeft (ST-CUS06-007-BE-15); QuestionReaderPort.drawable (ST-CUS06-005-BE-06); QuestionPicker.pick (ST-CUS06-002-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  start(): void {
    // TODO: 1 AssessmentSettingsReader.read.
    // TODO: 2 RetryPolicy.assertTriesLeft with QuizAttemptRepository.countUsed (control: limit reached
    //       means TriesUsedException 409 and no attempt is created, even when the call is made directly).
    // TODO: 3 QuestionReaderPort.drawable for the tenant, vehicle types and the customer's language.
    // TODO: 4 QuestionPicker.pick with the questions seen in earlier attempts
    //       (QuizAnswerRepository.seenQuestionIds) so unseen ones come first.
    // TODO: 5 Inside TransactionHelper.run: QuizAttemptRepository.close of any unsubmitted attempt
    //       (StatusTransitionPolicy.assertAllowed with AttemptTransitions.table),
    //       QuizAnswerRepository.clearForAttempt, QuizAttemptRepository.insert with pass mark and question
    //       count copied from the settings and dealer_id from CustomerDealerPort.dealerOf, QuizAnswerRepository.insertDrawn with the question versions,
    //       AuditWriter.record.
    // TODO: 6 Return the questions.
  }
}
