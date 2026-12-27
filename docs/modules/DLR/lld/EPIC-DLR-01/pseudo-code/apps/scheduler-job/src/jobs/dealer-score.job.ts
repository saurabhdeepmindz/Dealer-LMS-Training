/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/apps/scheduler-job/src/jobs/dealer-score.job.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-006-BE-01
 * @story US-DLR01-006
 * @contract TBD-DLR01-09 (TBD-Future)
 * @slice 6  @action new  @kind service
 */

/**
 * Class RTM: ST-DLR01-006-BE-01 | US-DLR01-006 | TBD-DLR01-09 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerScoreJob
 * In plain words: Does one job of the story: platform computes the monthly safety score of each dealer. In short: registered with SchedulerJobs.register (monthly, after the month closes); a short task: for each tenant of ActiveTenantListPort.list call DealerScoreService.runForTenant(month) and stop. ...
 * @dependencies SchedulerJobs.register (LLD-EPIC-PLT-02) (other epic or framework); DealerScoreService.runForTenant (ST-DLR01-006-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class DealerScoreJob {

  /**
   * @story US-DLR01-006  @contract TBD-DLR01-09 (TBD-Future)  @subtask ST-DLR01-006-BE-01
   * In plain words: registered with SchedulerJobs.register (monthly, after the month closes); a short task: for each tenant of ActiveTenantListPort.list call DealerScoreService.runForTenant(month) and stop. ...
   * @dependencies SchedulerJobs.register (LLD-EPIC-PLT-02) (other epic or framework); DealerScoreService.runForTenant (ST-DLR01-006-BE-02)
   */
  run(): void {
    // TODO: Registered with SchedulerJobs.register (monthly, after the month closes); a short task:
    //       for each tenant of ActiveTenantListPort.list call DealerScoreService.runForTenant(month) and
    //       stop. A failed run raises the alarm and can be run again.
  }
}
