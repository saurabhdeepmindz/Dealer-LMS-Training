/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/scheduler-job/src/services/usage-rollup.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-004-BE-08
 * @story US-TNT02-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-004-BE-08 | US-TNT02-004 | none | criteria none of its own (platform controls apply)
 * @class UsageRollupJob
 * In plain words: Does one job of the story: platform counts every use per tenant and month (phase 1). In short: hourly, for each tenant and capability sum the records of the month (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; running again gives the same numbers.
 * @dependencies UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04); MonthlyCountRepository.upsert (ST-TNT02-004-BE-05); LiveCounter.rebuild (ST-TNT02-004-BE-02); WarningRaiser.raiseDue (ST-TNT02-005-BE-02); UsageWarningNotifier.deliver (ST-TNT02-010-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageRollupJob {

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-08
   * In plain words: hourly, for each tenant and capability sum the records of the month (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; running again gives the same numbers.
   * @dependencies UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04); MonthlyCountRepository.upsert (ST-TNT02-004-BE-05); LiveCounter.rebuild (ST-TNT02-004-BE-02); WarningRaiser.raiseDue (ST-TNT02-005-BE-02); UsageWarningNotifier.deliver (ST-TNT02-010-BE-01)
   */
  run(): void {
    // TODO: 1 Hourly, for each tenant and capability sum the records of the month
    //       (UsageRecordRepository.sumByMonth) and MonthlyCountRepository.upsert; running again gives the
    //       same numbers.
    // TODO: 2 At the first moment of a new month the live counters start at zero (LiveCounter.rebuild
    //       from the new month's records).
    // TODO: 3 Call WarningRaiser.raiseDue (slice 5) and UsageWarningNotifier.deliver (slice 10).
  }
}
