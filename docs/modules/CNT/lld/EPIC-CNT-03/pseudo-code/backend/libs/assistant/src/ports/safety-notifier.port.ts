/**
 * @lld EPIC-CNT-03 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-03/LLD-EPIC-CNT-03-assistant-knowledge-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-03/pseudo-code/backend/libs/assistant/src/ports/safety-notifier.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT03-005-BE-01
 * @story US-CNT03-005
 * @contract none (internal)
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CNT03-005-BE-01 | US-CNT03-005 | none (internal) | criteria none of its own (platform controls apply)
 * @class SafetyNotifierPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented later by the safety notification (TBD-CNT03-05); only UnansweredReviewService.flag calls it.
 * @dependencies UnansweredReviewService.flag (ST-CNT03-004-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SafetyNotifierPort {

  /**
   * @story US-CNT03-005  @contract none (internal)  @subtask ST-CNT03-005-BE-01
   * In plain words: contract of flagged: input, answer and refusals as in the register of LLD section 3 (Implemented later by the safety notification (TBD-CNT03-05); only UnansweredReviewService.flag calls ...
   * @dependencies UnansweredReviewService.flag (ST-CNT03-004-BE-01)
   */
  // TODO: Contract of flagged: input, answer and refusals as in the register of LLD section 3
  //       (Implemented later by the safety notification (TBD-CNT03-05); only UnansweredReviewService.flag
  //       calls it.).
  flagged(): unknown;
}
