/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/ports/question-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-005-BE-06
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS06-005-BE-06 | US-CUS06-005 | none | criteria AC-SEC-CUS-06-X-04
 * @class QuestionReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls keysFor.
 * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface QuestionReaderPort {

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-06
   * In plain words: contract of count: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService ...
   * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
   */
  // TODO: Contract of count: input, answer and refusals as in the register of LLD section 3 (Bound by
  //       PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls
  //       keysFor.).
  count(): unknown;

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-06
   * In plain words: contract of drawable: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService ...
   * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
   */
  // TODO: Contract of drawable: input, answer and refusals as in the register of LLD section 3 (Bound
  //       by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls
  //       keysFor.).
  drawable(): unknown;

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-06
   * In plain words: contract of byVersions: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService ...
   * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
   */
  // TODO: Contract of byVersions: input, answer and refusals as in the register of LLD section 3
  //       (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only
  //       ScoringService calls keysFor.).
  byVersions(): unknown;

  /**
   * @story US-CUS06-005  @contract none  @subtask ST-CUS06-005-BE-06
   * In plain words: contract of keysFor: input, answer and refusals as in the register of LLD section 3 (Bound by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService ...
   * @dependencies PublishedQuestionAdapter (ST-CUS06-005-BE-07); ScoringService (ST-CUS06-005-BE-04)
   */
  // TODO: Contract of keysFor: input, answer and refusals as in the register of LLD section 3 (Bound
  //       by PublishedQuestionAdapter over PublishedQuestionReader of EPIC-CNT-02; only ScoringService calls
  //       keysFor.).
  keysFor(): unknown;
}
