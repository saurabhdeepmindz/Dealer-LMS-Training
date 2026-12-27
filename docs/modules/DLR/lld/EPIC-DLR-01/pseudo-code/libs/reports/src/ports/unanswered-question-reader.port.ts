/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/unanswered-question-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-004-BE-06
 * @story US-DLR01-004
 * @contract TBD-DLR01-05, TBD-DLR01-08 (TBD-Future)
 * @slice 4  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-004-BE-06 | US-DLR01-004 | TBD-DLR01-05, TBD-DLR01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class UnansweredQuestionReaderPort
 * In plain words: A named door to the unanswered-question records the content epic writes when the chat reports a fallback.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface UnansweredQuestionReaderPort {

  /**
   * @story US-DLR01-004  @contract TBD-DLR01-05, TBD-DLR01-08 (TBD-Future)  @subtask ST-DLR01-004-BE-06
   * In plain words: input: tenant, dealer, period, handled filter and page. Answer: rows of question key, text already masked, times asked and last asked date, for this dealer only.
   * @dependencies none
   */
  // TODO: 1 Input: tenant, dealer, period, handled filter and page. Answer: rows of question key, text
  //       already masked, times asked and last asked date, for this dealer only.
  // TODO: 2 The chat code base is not touched: only the records are read.
  forDealer(): unknown;
}
