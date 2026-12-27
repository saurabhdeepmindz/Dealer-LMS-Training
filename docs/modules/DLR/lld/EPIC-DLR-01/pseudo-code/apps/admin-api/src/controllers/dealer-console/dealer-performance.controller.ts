/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-performance.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-008-BE-01
 * @story US-DLR01-008
 * @contract TBD-DLR01-13 (TBD-Future)
 * @slice 8  @action new  @kind controller
 */

/**
 * Class RTM: ST-DLR01-008-BE-01 | US-DLR01-008 | TBD-DLR01-13 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerPerformanceController
 * In plain words: Thin door for the dealer's own performance report.
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); PerformanceQueryDto (ST-DLR01-008-BE-02); DealerPerformanceReport.read (ST-DLR01-008-BE-04); DealerPerformanceTransformer (ST-DLR01-008-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerPerformanceController {

  /**
   * @story US-DLR01-008  @contract TBD-DLR01-13 (TBD-Future)  @subtask ST-DLR01-008-BE-01
   * In plain words: route needs dealer.console.performance (RequirePermission); only a Dealer Administrator passes.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); PerformanceQueryDto (ST-DLR01-008-BE-02); DealerPerformanceReport.read (ST-DLR01-008-BE-04); DealerPerformanceTransformer (ST-DLR01-008-BE-03)
   */
  get(): void {
    // TODO: 1 Route needs dealer.console.performance (RequirePermission); only a Dealer Administrator
    //       passes.
    // TODO: 2 Validate the query with PerformanceQueryDto; call DealerPerformanceReport.read with the
    //       dealer from the session.
    // TODO: 3 Return the report through DealerPerformanceTransformer.
  }
}
