/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/admin-api/src/controllers/dealer-console/dealer-scores.controller.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-02
 * @story US-DLR01-007
 * @contract TBD-DLR01-12 (TBD-Future)
 * @slice 7  @action new  @kind controller
 */

/**
 * Class RTM: ST-DLR01-007-BE-02 | US-DLR01-007 | TBD-DLR01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerScoresController
 * In plain words: Thin door for the list of every dealer's score of a month.
 * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoresQueryDto (ST-DLR01-007-BE-04); ScoreFormulaSetting.scoresOfMonth (ST-DLR01-007-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScoresController {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-02
   * In plain words: route needs dealer.console.scores.all (RequirePermission); only the Tenant Administrator passes; a Dealer Administrator, Dealer Staff or Content Owner is refused and logged.
   * @dependencies RequirePermission (LLD-EPIC-PLT-01, ST-PLT01-001-BE-06); ScoresQueryDto (ST-DLR01-007-BE-04); ScoreFormulaSetting.scoresOfMonth (ST-DLR01-007-BE-06)
   */
  list(): void {
    // TODO: 1 Route needs dealer.console.scores.all (RequirePermission); only the Tenant Administrator
    //       passes; a Dealer Administrator, Dealer Staff or Content Owner is refused and logged.
    // TODO: 2 Validate the query with ScoresQueryDto; call ScoreFormulaSetting.scoresOfMonth; return
    //       the scores and the tenant average.
  }
}
