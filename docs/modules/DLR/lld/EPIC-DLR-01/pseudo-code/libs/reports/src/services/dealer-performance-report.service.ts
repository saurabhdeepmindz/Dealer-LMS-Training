/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-performance-report.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-04
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-008-BE-04 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerPerformanceReport
 * In plain words: Does one job of the story: dealer Administrator reads the dealer's performance report. In short: DealerScope.requireDealer; month defaults to the last closed month (suggested).
 * @dependencies DealerScope.requireDealer (ST-DLR01-009-BE-01); DealerScoreRepository (ST-DLR01-006-BE-09); ScoreStatusPolicy.statusOf (ST-DLR01-008-BE-05); DealerConsoleAudit.record (ST-DLR01-010-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerPerformanceReport {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-04
   * In plain words: DealerScope.requireDealer; month defaults to the last closed month (suggested).
   * @dependencies DealerScope.requireDealer (ST-DLR01-009-BE-01); DealerScoreRepository (ST-DLR01-006-BE-09); ScoreStatusPolicy.statusOf (ST-DLR01-008-BE-05); DealerConsoleAudit.record (ST-DLR01-010-BE-01)
   */
  read(): void {
    // TODO: 1 DealerScope.requireDealer; month defaults to the last closed month (suggested).
    // TODO: 2 DealerScoreRepository.findForDealer, history (trend) and averageForMonth: only the
    //       dealer's own rows and the tenant average, which carries no names.
    // TODO: 3 ScoreStatusPolicy.statusOf: a month not closed or not scored returns the status and no
    //       number.
    // TODO: 4 DealerConsoleAudit.record('score read').
  }
}
