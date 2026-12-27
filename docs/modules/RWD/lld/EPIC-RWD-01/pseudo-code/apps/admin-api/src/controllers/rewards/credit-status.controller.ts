/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/controllers/rewards/credit-status.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-008-BE-07
 * @story US-RWD01-008
 * @contract TBD-RWD01-14 (TBD-Future)
 * @slice 8  @action new  @kind controller
 */

/**
 * Class RTM: ST-RWD01-008-BE-07 | US-RWD01-008 | TBD-RWD01-14 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CreditStatusController
 * In plain words: Thin door for the Tenant Administrator's list of points credits.
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CreditStatusQueryDto (ST-RWD01-008-BE-08); LoyaltyCreditService.statusList (ST-RWD01-008-BE-01); CreditStatusTransformer (ST-RWD01-008-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreditStatusController {

  /**
   * @story US-RWD01-008  @contract TBD-RWD01-14 (TBD-Future)  @subtask ST-RWD01-008-BE-07
   * In plain words: route needs rewards.credits.read (RequirePermission); RouteGuard refuses any other role.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); RouteGuard (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); CreditStatusQueryDto (ST-RWD01-008-BE-08); LoyaltyCreditService.statusList (ST-RWD01-008-BE-01); CreditStatusTransformer (ST-RWD01-008-BE-09)
   */
  list(): void {
    // TODO: 1 Route needs rewards.credits.read (RequirePermission); RouteGuard refuses any other role.
    // TODO: 2 Validate the query with CreditStatusQueryDto; call LoyaltyCreditService.statusList for
    //       the tenant of the session.
    // TODO: 3 Return the list through CreditStatusTransformer.
  }
}
