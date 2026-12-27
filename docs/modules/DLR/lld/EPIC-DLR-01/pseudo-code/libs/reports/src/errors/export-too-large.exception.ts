/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/export-too-large.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-11
 * @story US-DLR01-003
 * @contract TBD-DLR01-03 (TBD-Future)
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-DLR01-003-BE-11 | US-DLR01-003 | TBD-DLR01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ExportTooLargeException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportTooLargeException {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03 (TBD-Future)  @subtask ST-DLR01-003-BE-11
   * In plain words: raised when: More rows than the limit. What the caller gets: 409 with a message.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: More rows than the limit. What the caller gets: 409 with a message.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
