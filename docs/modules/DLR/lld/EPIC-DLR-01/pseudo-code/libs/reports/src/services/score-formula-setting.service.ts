/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/services/score-formula-setting.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-007-BE-06
 * @story US-DLR01-007
 * @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)
 * @slice 7  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-007-BE-06 | US-DLR01-007 | TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class ScoreFormulaSetting
 * In plain words: Does one job of the story: tenant Administrator sets the score formula and reads all dealers' scores. In short: permission dealer.console.formula only for the Tenant Administrator; a Dealer Administrator or Staff member is refused (RouteGuard) and the refusal is written.
 * @dependencies ScoreFormulaRepository.latest (ST-DLR01-007-BE-09); ScoreFormulaPolicy.assertValid (ST-DLR01-007-BE-07); ScoreFormulaRepository.insertVersion (ST-DLR01-007-BE-09); DealerConsoleAudit.record (ST-DLR01-010-BE-01); DealerScoreRepository.listForMonth (ST-DLR01-006-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ScoreFormulaSetting {

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-06
   * In plain words: read the latest formula of the tenant from ScoreFormulaRepository.latest.
   * @dependencies ScoreFormulaRepository.latest (ST-DLR01-007-BE-09)
   */
  read(): void {
    // TODO: 1 Read the latest formula of the tenant from ScoreFormulaRepository.latest.
    // TODO: 2 Return it with its version, or the status not set when there is none; the platform never
    //       supplies a formula.
  }

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-06
   * In plain words: permission dealer.console.formula only for the Tenant Administrator; a Dealer Administrator or Staff member is refused (RouteGuard) and the refusal is written.
   * @dependencies ScoreFormulaPolicy.assertValid (ST-DLR01-007-BE-07); ScoreFormulaRepository.insertVersion (ST-DLR01-007-BE-09); DealerConsoleAudit.record (ST-DLR01-010-BE-01)
   */
  save(): void {
    // TODO: 1 Permission dealer.console.formula only for the Tenant Administrator; a Dealer
    //       Administrator or Staff member is refused (RouteGuard) and the refusal is written.
    // TODO: 2 ScoreFormulaPolicy.assertValid: only the three measures of the FRD (used, finished,
    //       assessed), weights that add up to 100, else WeightsInvalidException (422 with the field).
    // TODO: 3 ScoreFormulaRepository.insertVersion (a new version; the platform provider sets no
    //       formula).
    // TODO: 4 Audit 'formula saved'. The next job run uses it.
  }

  /**
   * @story US-DLR01-007  @contract TBD-DLR01-10, TBD-DLR01-11, TBD-DLR01-12 (TBD-Future)  @subtask ST-DLR01-007-BE-06
   * In plain words: read the stored scores of every dealer for the month and the tenant average (DealerScoreRepository.listForMonth, averageForMonth); no recognition is built (Q-017, P-4). Tenant-wide ...
   * @dependencies DealerScoreRepository.listForMonth (ST-DLR01-006-BE-09)
   */
  scoresOfMonth(): void {
    // TODO: Read the stored scores of every dealer for the month and the tenant average
    //       (DealerScoreRepository.listForMonth, averageForMonth); no recognition is built (Q-017, P-4).
    //       Tenant-wide reports stay on the tenant report routes.
  }
}
