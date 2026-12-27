/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/staff-name-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-002-BE-09
 * @story US-DLR01-002
 * @contract TBD-DLR01-02 (TBD-Future)
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-002-BE-09 | US-DLR01-002 | TBD-DLR01-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class StaffNameReaderPort
 * In plain words: A named door to the names of dealer staff.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface StaffNameReaderPort {

  /**
   * @story US-DLR01-002  @contract TBD-DLR01-02 (TBD-Future)  @subtask ST-DLR01-002-BE-09
   * In plain words: input: staff ids of one dealer. Answer: first and last name for each; an unknown id returns nothing.
   * @dependencies none
   */
  // TODO: 1 Input: staff ids of one dealer. Answer: first and last name for each; an unknown id
  //       returns nothing.
  // TODO: 2 Used only for the redeemed rows; no phone or e-mail is part of the answer.
  namesOf(): unknown;
}
