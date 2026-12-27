/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/live-counter.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-004-BE-02
 * @story US-TNT02-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-004-BE-02 | US-TNT02-004 | none | criteria none of its own (platform controls apply)
 * @class LiveCounter
 * In plain words: Fast counter per tenant, capability and month.
 * @dependencies TransactionHelper.afterCommit (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LiveCounter {

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-02
   * In plain words: adds one use to the counter
   * @dependencies TransactionHelper.afterCommit (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
   */
  increment(): void {
    // TODO: Add the amount to the cache counter of tenant, capability and month; called only after the
    //       commit (TransactionHelper.afterCommit).
  }

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-02
   * In plain words: reads the counter
   * @dependencies none
   */
  read(): void {
    // TODO: Return the cache value; when the entry is missing call rebuild once and return the result.
  }

  /**
   * @story US-TNT02-004  @contract none  @subtask ST-TNT02-004-BE-02
   * In plain words: builds the counter again from the records
   * @dependencies UsageRecordRepository.sumByMonth (ST-TNT02-004-BE-04)
   */
  rebuild(): void {
    // TODO: Sum the usage records of the month (UsageRecordRepository.sumByMonth) and set the counter;
    //       running again gives the same number.
  }
}
