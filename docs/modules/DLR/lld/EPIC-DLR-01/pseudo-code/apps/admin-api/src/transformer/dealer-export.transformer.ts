/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-export.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-03
 * @story US-DLR01-003
 * @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-DLR01-003-BE-03 | US-DLR01-003 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerExportTransformer
 * In plain words: Builds the answers of the export calls.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerExportTransformer {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)  @subtask ST-DLR01-003-BE-03
   * In plain words: start: exportId and state running. Status: state (running, ready, failed), row count when ready, and the address and its expiry time when ready.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Start: exportId and state running. Status: state (running, ready, failed), row count
    //       when ready, and the address and its expiry time when ready.
    // TODO: 2 Never return the storage path, the checksum or another user's export.
  }
}
