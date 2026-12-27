/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/release-approval.groovy
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-005-IN-04
 * @story US-PLT02-005
 * @contract none (platform)
 * @slice 5  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-005-IN-04 | US-PLT02-005 | none (platform) | criteria none of its own (platform controls apply)
 * @class ReleaseApproval
 * In plain words: A pipeline stage that waits for a named approver.
 * @dependencies OperatorAccess (ST-PLT02-005-IN-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ReleaseApproval {

  /**
   * @story US-PLT02-005  @contract none (platform)  @subtask ST-PLT02-005-IN-04
   * In plain words: holds the release until the approver says yes
   * @dependencies OperatorAccess (ST-PLT02-005-IN-06)
   */
  requireApprover(): void {
    // TODO: 1 Pause before UAT and production; only a named approver (TBD-PLT02-05) can continue;
    //       record who approved and when.
    // TODO: 2 An approval by the person who started the release alone is refused (OperatorAccess).
  }
}
