/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/errors/weights-invalid.exception.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-10
 * @story US-DLR01-007
 * @contract TBD-DLR01-11 (TBD-Future)
 * @slice 7  @action new  @kind exception
 */

/**
 * Class RTM: ST-DLR01-007-BE-10 | US-DLR01-007 | TBD-DLR01-11 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class WeightsInvalidException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class WeightsInvalidException {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-11 (TBD-Future)  @subtask ST-DLR01-007-BE-10
   * In plain words: raised when: Weights do not add up to 100 or a key is unknown. What the caller gets: 422 with the field named.
   * @dependencies none
   */
  toBody(): void {
    // TODO: Raised when: Weights do not add up to 100 or a key is unknown. What the caller gets: 422
    //       with the field named.
    // TODO: Carry a stable error code and a safe message; no name, number or code value in the message
    //       (the platform error filter builds the body).
  }
}
