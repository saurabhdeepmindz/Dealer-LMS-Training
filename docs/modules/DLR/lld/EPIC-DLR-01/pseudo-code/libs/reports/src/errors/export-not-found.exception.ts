/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/export-not-found.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-12
 * @story US-DLR01-003
 * @contract TBD-DLR01-04 (TBD-Future)
 * @slice 3  @action new  @kind exception
 */

/**
 * Class RTM: ST-DLR01-003-BE-12 | US-DLR01-003 | TBD-DLR01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ExportNotFoundException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportNotFoundException {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-04 (TBD-Future)  @subtask ST-DLR01-003-BE-12
   * In plain words: raised when: Export of another dealer, not ready or expired. What the caller gets: 404, no address.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Export of another dealer, not ready or expired. What the caller gets: 404, no
    //       address.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
