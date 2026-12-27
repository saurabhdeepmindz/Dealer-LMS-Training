/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/tests/tenancy/dealer-scope.probe.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-009-BE-04
 * @story US-DLR01-009
 * @contract none
 * @slice 9  @action new  @kind test
 */

/**
 * Class RTM: ST-DLR01-009-BE-04 | US-DLR01-009 | none | criteria none of its own (platform controls apply)
 * @class DealerScopeProbe
 * In plain words: Probe that tries to read and write across a dealer or tenant border.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScopeProbe {

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-04
   * In plain words: for each route that reads, call it as an Administrator of D1 with the id of a row of D2.
   * @dependencies none
   */
  crossDealerRead(): void {
    // TODO: 1 For each route that reads, call it as an Administrator of D1 with the id of a row of D2.
    // TODO: 2 Expect 404 or a refusal and no data of D2.
  }

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-04
   * In plain words: for each route that writes (marks, export start), call it as D1 with an id of D2.
   * @dependencies none
   */
  crossDealerWrite(): void {
    // TODO: 1 For each route that writes (marks, export start), call it as D1 with an id of D2.
    // TODO: 2 Expect 404 and no row changed.
  }

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-04
   * In plain words: repeat the reads with an id of another tenant.
   * @dependencies none
   */
  crossTenantRead(): void {
    // TODO: 1 Repeat the reads with an id of another tenant.
    // TODO: 2 Expect 404 and no data.
  }
}
