/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-unanswered.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-004-BE-01
 * @story US-DLR01-004
 * @contract TBD-DLR01-05 (TBD-Future)
 * @slice 4  @action new  @kind controller
 */

/**
 * Class RTM: ST-DLR01-004-BE-01 | US-DLR01-004 | TBD-DLR01-05 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerUnansweredController
 * In plain words: Thin door for the dealer's list of unanswered questions.
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); UnansweredQueryDto (ST-DLR01-004-BE-02); DealerUnansweredQuery.list (ST-DLR01-004-BE-04); UnansweredQuestionTransformer (ST-DLR01-004-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerUnansweredController {

  /**
   * @story US-DLR01-004  @contract TBD-DLR01-05 (TBD-Future)  @subtask ST-DLR01-004-BE-01
   * In plain words: route needs dealer.console.questions (RequirePermission); Dealer Administrator and Dealer Staff pass, any other caller is refused and logged.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); UnansweredQueryDto (ST-DLR01-004-BE-02); DealerUnansweredQuery.list (ST-DLR01-004-BE-04); UnansweredQuestionTransformer (ST-DLR01-004-BE-03)
   */
  list(): void {
    // TODO: 1 Route needs dealer.console.questions (RequirePermission); Dealer Administrator and
    //       Dealer Staff pass, any other caller is refused and logged.
    // TODO: 2 Validate the query with UnansweredQueryDto; call DealerUnansweredQuery.list with the
    //       dealer from the session.
    // TODO: 3 Return the page through UnansweredQuestionTransformer.
  }
}
