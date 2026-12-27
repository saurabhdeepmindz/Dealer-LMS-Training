/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/customer-import-state.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-008-BE-07
 * @story US-INT02-008
 * @contract none
 * @slice 8  @action StatusTransitionPolicy, TransitionTable, IllegalTransitionException  @kind policy
 */

/**
 * Class RTM: ST-INT02-008-BE-07 | US-INT02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerImportStatePolicy
 * @owasp A04 AC-SEC-INT02-X-15
 * Control (A04): An import changes state only by an allowed step [Reuse StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Keeps the allowed steps of an import state.
 * @dependencies IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerImportStatePolicy {

  /**
   * @story US-INT02-008  @contract none  @subtask ST-INT02-008-BE-07
   * In plain words: allow running to finished and running to failed only; finished and failed are final.
   * @dependencies IllegalTransitionException (LLD-EPIC-PLT-01, ST-PLT01-005-BE-06)
   */
  assertAllowed(): void {
    // TODO: 1 Allow running to finished and running to failed only; finished and failed are final.
    // TODO: 2 Any other change throws IllegalTransitionException and leaves the state as it was.
  }
}
