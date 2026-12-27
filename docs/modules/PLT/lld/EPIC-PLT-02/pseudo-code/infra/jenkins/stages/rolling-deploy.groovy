/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/rolling-deploy.groovy
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-005-IN-02
 * @story US-PLT02-005
 * @contract none (platform)
 * @slice 5  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-005-IN-02 | US-PLT02-005 | none (platform) | criteria none of its own (platform controls apply)
 * @class RollingDeploy
 * In plain words: A pipeline stage that replaces the service tasks one at a time.
 * @dependencies HealthWatch.watchReadiness (ST-PLT02-005-IN-03); HealthWatch.rollBack (ST-PLT02-005-IN-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RollingDeploy {

  /**
   * @story US-PLT02-005  @contract none (platform)  @subtask ST-PLT02-005-IN-02
   * In plain words: keeps at least two customer-api tasks in service
   * @dependencies HealthWatch.watchReadiness (ST-PLT02-005-IN-03); HealthWatch.rollBack (ST-PLT02-005-IN-03)
   */
  deployTaskByTask(): void {
    // TODO: 1 For each task: start the new task, wait until it is ready, then stop one old task; never
    //       drop below two customer-api tasks in service.
    // TODO: 2 After each task call HealthWatch.watchReadiness; stop the loop at the first failure and
    //       call HealthWatch.rollBack.
  }
}
