/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-measures-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-04
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-006-BE-04 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerMeasuresReaderPort
 * In plain words: A named door to the monthly counts of a dealer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface DealerMeasuresReaderPort {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-04
   * In plain words: input: tenant and month. Answer: for each active dealer the customers who used the programme, who finished it and who were assessed; implemented by the reporting library of the tenant ...
   * @dependencies none
   */
  // TODO: 1 Input: tenant and month. Answer: for each active dealer the customers who used the
  //       programme, who finished it and who were assessed; implemented by the reporting library of the
  //       tenant reports.
  // TODO: 2 A dealer with no customers is returned with zeros, not left out.
  measuresForMonth(): unknown;
}
