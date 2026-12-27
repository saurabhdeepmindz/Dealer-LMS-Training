/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/question-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-005-BE-08
 * @story US-DLR01-005
 * @contract TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future)
 * @slice 5  @action new  @kind exception
 */

/**
 * Class RTM: ST-DLR01-005-BE-08 | US-DLR01-005 | TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class QuestionNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuestionNotFoundException {

  /**
   * @story US-DLR01-005  @contract TBD-DLR01-06, TBD-DLR01-07, TBD-DLR01-08 (TBD-Future)  @subtask ST-DLR01-005-BE-08
   * In plain words: raised when: Question of another dealer or unknown. What the caller gets: 404.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Question of another dealer or unknown. What the caller gets: 404.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
