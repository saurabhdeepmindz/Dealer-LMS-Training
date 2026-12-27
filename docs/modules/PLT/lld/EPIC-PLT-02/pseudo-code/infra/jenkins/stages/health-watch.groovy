/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/infra/jenkins/stages/health-watch.groovy
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-005-IN-03
 * @story US-PLT02-005
 * @contract API-HLT-02
 * @slice 5  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-005-IN-03 | US-PLT02-005 | API-HLT-02 | criteria none of its own (platform controls apply)
 * @class HealthWatch
 * In plain words: A pipeline stage that watches readiness after a deploy and rolls back.
 * @dependencies RollingDeploy (ST-PLT02-005-IN-02); RecordPlatformActionCommand.run (ST-PLT02-003-BE-11); PlatformAlarmRules (ST-PLT02-011-IN-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HealthWatch {

  /**
   * @story US-PLT02-005  @contract API-HLT-02  @subtask ST-PLT02-005-IN-03
   * In plain words: polls API-HLT-02 for a stated time
   * @dependencies RollingDeploy (ST-PLT02-005-IN-02); RecordPlatformActionCommand.run (ST-PLT02-003-BE-11)
   */
  watchReadiness(): void {
    // TODO: 1 After each task is replaced, call the readiness route (API-HLT-02) every few seconds for
    //       the time stated in the settings.
    // TODO: 2 Any 503 or no answer counts as a failure; return failed to the caller.
  }

  /**
   * @story US-PLT02-005  @contract API-HLT-02  @subtask ST-PLT02-005-IN-03
   * In plain words: puts the previous release back
   * @dependencies PlatformAlarmRules (ST-PLT02-011-IN-01)
   */
  rollBack(): void {
    // TODO: 1 Put the previous image back, stop the release and raise the alarm through
    //       PlatformAlarmRules (slice 11).
    // TODO: 2 Write the reason and the release id in the pipeline log.
  }
}
