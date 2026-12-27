/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/usage-counter.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-04
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action CachePort  @kind service
 */

/**
 * Class RTM: ST-INT01-008-BE-04 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class UsageCounter
 * In plain words: Does one job of the story: A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase).
 * @dependencies ApiKeyUsageRepository.increment (ST-INT01-008-BE-07); FailedKeyWatch (ST-INT01-008-BE-05); ApiKeyUsageRepository.readPeriod (ST-INT01-008-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class UsageCounter {

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-04
   * In plain words: raise calls by one in api_key_usage for the key and today (ApiKeyUsageRepository.increment) and set last_used_at on the key.
   * @dependencies ApiKeyUsageRepository.increment (ST-INT01-008-BE-07)
   */
  recordAccepted(): void {
    // TODO: 1 Raise calls by one in api_key_usage for the key and today
    //       (ApiKeyUsageRepository.increment) and set last_used_at on the key.
    // TODO: 2 Do it after the answer is decided and never let a failure here change the answer of the
    //       call.
  }

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-04
   * In plain words: raise refused by one for the key and today; a call with an unknown key has no key id and is counted by FailedKeyWatch instead.
   * @dependencies FailedKeyWatch (ST-INT01-008-BE-05)
   */
  recordRefused(): void {
    // TODO: Raise refused by one for the key and today; a call with an unknown key has no key id and
    //       is counted by FailedKeyWatch instead.
  }

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-04
   * In plain words: read the rows of the key for the period (ApiKeyUsageRepository.readPeriod) and add calls and refused.
   * @dependencies ApiKeyUsageRepository.readPeriod (ST-INT01-008-BE-07)
   */
  read(): void {
    // TODO: 1 Read the rows of the key for the period (ApiKeyUsageRepository.readPeriod) and add calls
    //       and refused.
    // TODO: 2 A key never used returns 0, 0 and lastUsedAt empty.
  }
}
