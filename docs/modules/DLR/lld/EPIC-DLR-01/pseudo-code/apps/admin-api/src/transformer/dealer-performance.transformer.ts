/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/transformer/dealer-performance.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-03
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind transformer
 */

/**
 * Class RTM: ST-DLR01-008-BE-03 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerPerformanceTransformer
 * In plain words: Builds the performance answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerPerformanceTransformer {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-03
   * In plain words: return month, status, score (only when available), the three measures, the trend of earlier months and the tenant average of the same month.
   * @dependencies none
   */
  toBody(): void {
    // TODO: 1 Return month, status, score (only when available), the three measures, the trend of
    //       earlier months and the tenant average of the same month.
    // TODO: 2 The average is one number; no other dealer's name, id or score is in the answer.
  }
}
