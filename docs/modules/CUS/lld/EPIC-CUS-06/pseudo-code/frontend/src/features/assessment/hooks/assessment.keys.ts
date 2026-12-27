/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/frontend/src/features/assessment/hooks/assessment.keys.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-010-FE-07
 * @story US-CUS06-010
 * @contract none
 * @slice 10  @action new  @kind hook
 * @hf HF-CUS-11-assessment-introduction.html  (states: main, quiz-in-progress, quiz-already-passed)
 */

/**
 * Class RTM: ST-CUS06-010-FE-07 | US-CUS06-010 | none | criteria none of its own (platform controls apply)
 * @class assessmentKeys
 * In plain words: The query keys of the quiz data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function assessmentKeys(): unknown {

  /**
   * @story US-CUS06-010  @contract none  @subtask ST-CUS06-010-FE-07
   * In plain words: the root key
   * @dependencies none
   */
  function all(): void {
    // TODO: Return ['assessment']; every other key starts with it so one call can drop the quiz cache.
  }

  /**
   * @story US-CUS06-010  @contract none  @subtask ST-CUS06-010-FE-07
   * In plain words: key of the summary
   * @dependencies none
   */
  function summary(): void {
    // TODO: Return ['assessment', 'summary'].
  }

  /**
   * @story US-CUS06-010  @contract none  @subtask ST-CUS06-010-FE-07
   * In plain words: key of one attempt
   * @dependencies none
   */
  function attempt(): void {
    // TODO: Return ['assessment', 'attempt', attemptId].
  }

  /**
   * @story US-CUS06-010  @contract none  @subtask ST-CUS06-010-FE-07
   * In plain words: key of one result
   * @dependencies none
   */
  function result(): void {
    // TODO: Return ['assessment', 'result', attemptId].
  }
}
