/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/dealer-dashboard-query.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-001-BE-04
 * @story US-DLR01-001
 * @contract TBD-DLR01-01 (TBD-Future)
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-001-BE-04 | US-DLR01-001 | TBD-DLR01-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerDashboardQuery
 * In plain words: Does one job of the story: dealer Administrator reads the dealer dashboard and funnel. In short: dealer and tenant from DealerScope.requireDealer (slice 9).
 * @dependencies DealerScope.requireDealer (ST-DLR01-009-BE-01); ReportPeriodPolicy.parse (ST-DLR01-001-BE-05); DealerParticipationReaderPort (ST-DLR01-001-BE-07); FunnelPolicy (ST-DLR01-001-BE-06); DealerConsoleAudit.record (ST-DLR01-010-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerDashboardQuery {

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-04
   * In plain words: dealer and tenant from DealerScope.requireDealer (slice 9).
   * @dependencies DealerScope.requireDealer (ST-DLR01-009-BE-01); ReportPeriodPolicy.parse (ST-DLR01-001-BE-05); DealerParticipationReaderPort (ST-DLR01-001-BE-07); FunnelPolicy (ST-DLR01-001-BE-06); DealerConsoleAudit.record (ST-DLR01-010-BE-01)
   */
  read(): void {
    // TODO: 1 Dealer and tenant from DealerScope.requireDealer (slice 9).
    // TODO: 2 ReportPeriodPolicy.parse(from, to): both days included, inside the allowed list and
    //       range, else a 422 naming the field.
    // TODO: 3 DealerParticipationReaderPort.counts and funnel for this dealer and period (customers
    //       counted for the dealer of first entry, P-2).
    // TODO: 4 FunnelPolicy.assertNotLarger: a step is never larger than the one before.
    // TODO: 5 latestCustomerNames: the name only, whatever the size of the dealer (P-3).
    // TODO: 6 DealerConsoleAudit.record('dashboard read').
    // TODO: 7 Return the figures with the period used.
  }
}
