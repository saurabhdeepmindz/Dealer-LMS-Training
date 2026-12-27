/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/api-key-usage-report.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-009-BE-03
 * @story US-INT01-009
 * @contract none
 * @slice 9  @action BaseModel, TenantContext  @kind service
 */

/**
 * Class RTM: ST-INT01-009-BE-03 | US-INT01-009 | none | criteria none of its own (platform controls apply)
 * @class ApiKeyUsageReport
 * In plain words: Does one job of the story: tenant Administrator reads the use of a key and sets its call rate (Later phase). In short: read the counters of the key for the period (ApiKeyUsageRepository.readPeriod).
 * @dependencies ApiKeyUsageRepository.readPeriod (ST-INT01-008-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ApiKeyUsageReport {

  /**
   * @story US-INT01-009  @contract none  @subtask ST-INT01-009-BE-03
   * In plain words: read the counters of the key for the period (ApiKeyUsageRepository.readPeriod).
   * @dependencies ApiKeyUsageRepository.readPeriod (ST-INT01-008-BE-07)
   */
  forPeriod(): void {
    // TODO: 1 Read the counters of the key for the period (ApiKeyUsageRepository.readPeriod).
    // TODO: 2 Return zero calls, zero refused and a null last used time for a key never used.
    // TODO: 3 The period length is limited (RequestLimitsPolicy).
  }
}
