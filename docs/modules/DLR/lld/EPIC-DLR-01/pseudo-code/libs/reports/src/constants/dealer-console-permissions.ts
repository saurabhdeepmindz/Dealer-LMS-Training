/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/constants/dealer-console-permissions.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-009-BE-02
 * @story US-DLR01-009
 * @contract none
 * @slice 9  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-009-BE-02 | US-DLR01-009 | none | criteria none of its own (platform controls apply)
 * @class DealerConsolePermissions
 * @owasp A01 AC-SEC-DLR01-X-04
 * Control (A01): They are refused unless the contract names that role for the route; tenant-wide reports stay on the tenant report routes [Reuse RequirePermission, RouteGuard, PermissionResolver (LLD-EPIC-PLT-01)]
 * In plain words: The permission names of the dealer console.
 * @dependencies PermissionResolver (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerConsolePermissions {

  /**
   * @story US-DLR01-009  @contract none  @subtask ST-DLR01-009-BE-02
   * In plain words: declare dealer.console.read, dealer.console.export, dealer.console.questions, dealer.console.formula, dealer.console.scores.all and dealer.console.performance.
   * @dependencies PermissionResolver (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04)
   */
  names(): void {
    // TODO: Declare dealer.console.read, dealer.console.export, dealer.console.questions,
    //       dealer.console.formula, dealer.console.scores.all and dealer.console.performance.
    // TODO: PermissionResolver resolves them for the role in the session; no role name is written in a
    //       route.
  }
}
