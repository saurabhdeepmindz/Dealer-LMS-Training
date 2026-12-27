/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/tenant-totals-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-011-BE-03
 * @story US-DLR01-011
 * @contract none
 * @slice 11  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-011-BE-03 | US-DLR01-011 | none | criteria none of its own (platform controls apply)
 * @class TenantTotalsReaderPort
 * In plain words: A named door to the tenant totals of the tenant reports epic.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantTotalsReaderPort {

  /**
   * @story US-DLR01-011  @contract none  @subtask ST-DLR01-011-BE-03
   * In plain words: input: tenant and period. Answer: the tenant's signed in, Awareness, Education and Assessment counts, worked by the same rules as the tenant reports (EPIC-TEN-03).
   * @dependencies none
   */
  // TODO: Input: tenant and period. Answer: the tenant's signed in, Awareness, Education and
  //       Assessment counts, worked by the same rules as the tenant reports (EPIC-TEN-03).
  totalsForPeriod(): unknown;
}
