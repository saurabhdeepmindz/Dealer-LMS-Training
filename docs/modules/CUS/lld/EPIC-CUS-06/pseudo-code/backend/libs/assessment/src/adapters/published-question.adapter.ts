/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/adapters/published-question.adapter.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-07
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-005-BE-07 | US-CUS06-005 | none | criteria AC-SEC-CUS-06-X-04
 * @class PublishedQuestionAdapter
 * In plain words: Binds QuestionReaderPort to PublishedQuestionReader of LLD-EPIC-CNT-02 (ST-CNT02-003-BE-06).
 * @dependencies ScoringService.score (ST-CUS06-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishedQuestionAdapter {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-07
   * In plain words: counts published questions of the allowed vehicle types
   * @dependencies none
   */
  count(): void {
    // TODO: Call PublishedQuestionReader.count with the tenant and the allowed vehicle types; return
    //       the number only.
  }

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-07
   * In plain words: lists the ids of questions that may be drawn
   * @dependencies none
   */
  drawable(): void {
    // TODO: Call PublishedQuestionReader.drawable with the vehicle types and the ids already seen by
    //       the customer; return ids and versions, no answer data.
  }

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-07
   * In plain words: reads question text and options for the versions taken
   * @dependencies none
   */
  byVersions(): void {
    // TODO: Call PublishedQuestionReader.byVersions with the versions stored at the start of the
    //       attempt; return text, options and picture reference, never the correct option.
  }

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-07
   * In plain words: reads the correct option of each question for scoring
   * @dependencies ScoringService.score (ST-CUS06-005-BE-04)
   */
  keysFor(): void {
    // TODO: 1 Call PublishedQuestionReader.keysFor with the versions of the attempt; return a map
    //       questionId to correct position.
    // TODO: 2 Only ScoringService.score calls this method; the result is never logged or returned
    //       (AC-SEC-CUS-06-X-04).
  }
}
