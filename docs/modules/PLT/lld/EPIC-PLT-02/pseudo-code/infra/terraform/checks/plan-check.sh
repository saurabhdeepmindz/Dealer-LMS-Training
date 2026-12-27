/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/terraform/checks/plan-check.sh
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-004-IN-09
 * @story US-PLT02-004
 * @contract none (platform)
 * @slice 4  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-004-IN-09 | US-PLT02-004 | none (platform) | criteria none of its own (platform controls apply)
 * @class PlanCheck
 * In plain words: A script that reads the infrastructure plan before it is applied.
 * @dependencies ReleaseApproval (ST-PLT02-005-IN-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PlanCheck {

  /**
   * @story US-PLT02-004  @contract none (platform)  @subtask ST-PLT02-004-IN-09
   * In plain words: stops the release when the plan is unsafe
   * @dependencies ReleaseApproval (ST-PLT02-005-IN-04)
   */
  run(): void {
    // TODO: 1 Run the plan for the environment and read its output; fail with a clear message if it
    //       would destroy a data store, open a public bucket or change another environment.
    // TODO: 2 Print the resources to be added, changed and removed so the approver can read them
    //       (ReleaseApproval).
  }
}
