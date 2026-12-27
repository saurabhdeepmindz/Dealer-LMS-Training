/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/policies/export-limits.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-07
 * @story US-DLR01-003
 * @contract TBD-DLR01-03 (TBD-Future)
 * @slice 3  @action new  @kind policy
 */

/**
 * Class RTM: ST-DLR01-003-BE-07 | US-DLR01-003 | TBD-DLR01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ExportLimitsPolicy
 * In plain words: Keeps the size limit of an export.
 * @dependencies DealerExportSettings.maxRows (ST-DLR01-003-BE-08); ExportTooLargeException (ST-DLR01-003-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ExportLimitsPolicy {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03 (TBD-Future)  @subtask ST-DLR01-003-BE-07
   * In plain words: count the rows of the filter with one count query (no rows are read).
   * @dependencies DealerExportSettings.maxRows (ST-DLR01-003-BE-08); ExportTooLargeException (ST-DLR01-003-BE-11)
   */
  assertWithinRows(): void {
    // TODO: 1 Count the rows of the filter with one count query (no rows are read).
    // TODO: 2 When the count is above DealerExportSettings.maxRows throw ExportTooLargeException (409,
    //       message to narrow the filter).
  }
}
