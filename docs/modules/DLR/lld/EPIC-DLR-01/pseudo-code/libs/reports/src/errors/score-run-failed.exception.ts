/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/score-run-failed.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-11
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind exception
 */

/**
 * Class RTM: ST-DLR01-006-BE-11 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreRunFailedException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreRunFailedException {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-11
   * In plain words: raised when: Run failed midway. What the caller gets: Roll back the month, re-run safely.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Run failed midway. What the caller gets: Roll back the month, re-run safely.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
