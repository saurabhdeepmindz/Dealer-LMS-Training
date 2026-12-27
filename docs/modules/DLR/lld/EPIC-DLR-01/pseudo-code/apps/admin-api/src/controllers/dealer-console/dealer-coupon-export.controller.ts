/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-coupon-export.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-003-BE-01
 * @story US-DLR01-003
 * @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)
 * @slice 3  @action new  @kind controller
 */

/**
 * Class RTM: ST-DLR01-003-BE-01 | US-DLR01-003 | TBD-DLR01-03, TBD-DLR01-04 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerCouponExportController
 * In plain words: Thin door for the coupon export (start, status).
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); StartExportDto (ST-DLR01-003-BE-02); DealerExportService.start (ST-DLR01-003-BE-04); DealerExportTransformer (ST-DLR01-003-BE-03); DealerExportService.status (ST-DLR01-003-BE-04); ExportNotFoundException (ST-DLR01-003-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerCouponExportController {

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)  @subtask ST-DLR01-003-BE-01
   * In plain words: route needs dealer.console.export (RequirePermission); only a Dealer Administrator passes.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); StartExportDto (ST-DLR01-003-BE-02); DealerExportService.start (ST-DLR01-003-BE-04); DealerExportTransformer (ST-DLR01-003-BE-03)
   */
  start(): void {
    // TODO: 1 Route needs dealer.console.export (RequirePermission); only a Dealer Administrator
    //       passes.
    // TODO: 2 Validate the body with StartExportDto and take the Idempotency-Key; a repeat returns the
    //       first export id.
    // TODO: 3 Call DealerExportService.start; answer 202 with the export id through
    //       DealerExportTransformer.
  }

  /**
   * @story US-DLR01-003  @contract TBD-DLR01-03, TBD-DLR01-04 (TBD-Future)  @subtask ST-DLR01-003-BE-01
   * In plain words: take the export id from the path (UUID) and call DealerExportService.status with the dealer and requester of the session.
   * @dependencies DealerExportService.status (ST-DLR01-003-BE-04); ExportNotFoundException (ST-DLR01-003-BE-12)
   */
  status(): void {
    // TODO: 1 Take the export id from the path (UUID) and call DealerExportService.status with the
    //       dealer and requester of the session.
    // TODO: 2 An export of another dealer or another user, not ready or expired answers 404 with no
    //       address (ExportNotFoundException).
    // TODO: 3 Return the state and, when ready, the short-lived address through the transformer.
  }
}
