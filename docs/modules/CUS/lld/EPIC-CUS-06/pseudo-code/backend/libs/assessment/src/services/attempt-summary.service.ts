/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt-summary.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-001-BE-03
 * @story US-CUS06-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-001-BE-03 | US-CUS06-001 | none | criteria none of its own (platform controls apply)
 * @class AttemptSummaryService
 * In plain words: Does one job of the story: platform gives the quiz introduction: status, number of questions, pass mark and tries. In short: AssessmentSettingsReader.read.
 * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); QuestionReaderPort.count (ST-CUS06-005-BE-06); QuizAttemptRepository.latestByCustomer (ST-CUS06-007-BE-07); RetryPolicy.triesLeft (ST-CUS06-007-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptSummaryService {

  /**
   * @story US-CUS06-001  @contract none  @subtask ST-CUS06-001-BE-03
   * In plain words: AssessmentSettingsReader.read.
   * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); QuestionReaderPort.count (ST-CUS06-005-BE-06); QuizAttemptRepository.latestByCustomer (ST-CUS06-007-BE-07); RetryPolicy.triesLeft (ST-CUS06-007-BE-15)
   */
  summarise(): void {
    // TODO: 1 AssessmentSettingsReader.read.
    // TODO: 2 QuestionReaderPort.count of published questions of the allowed vehicle types; when below
    //       the number set, throw NotEnoughQuestionsException (409) and log the problem with
    //       SecurityEventEmitter.
    // TODO: 3 QuizAttemptRepository.latestByCustomer and countUsed.
    // TODO: 4 Status: PASSED when any attempt passed, IN_PROGRESS with answered and skipped counts
    //       when an unsubmitted attempt exists and is not older than the keeping time, else NOT_STARTED.
    // TODO: 5 RetryPolicy.triesLeft.
  }
}
