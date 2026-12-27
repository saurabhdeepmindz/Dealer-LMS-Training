/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/api/phase-one-scope.spec.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-005-BE-02
 * @story US-PLT02-005
 * @contract none (platform)
 * @slice 5  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-005-BE-02 | US-PLT02-005 | none (platform) | criteria none of its own (platform controls apply)
 * @class PhaseOneScopeSpec
 * In plain words: Part of the story.
 * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PhaseOneScopeSpec {

  /**
   * @story US-PLT02-005  @contract none (platform)  @subtask ST-PLT02-005-BE-02
   * In plain words: collect every route, job and setting of the build (RouteInventory.collect); fail when one is not in PhaseOneScope (no games, NCR roll-out, riding simulator).
   * @dependencies RouteInventory.collect (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16)
   */
  assertOnlyPhaseOneRoutes(): void {
    // TODO: Collect every route, job and setting of the build (RouteInventory.collect); fail when one
    //       is not in PhaseOneScope (no games, NCR roll-out, riding simulator).
  }
}
