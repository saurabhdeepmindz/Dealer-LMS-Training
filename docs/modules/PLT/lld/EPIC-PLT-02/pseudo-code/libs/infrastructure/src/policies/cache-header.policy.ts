/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/infrastructure/src/policies/cache-header.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-007-BE-01
 * @story US-PLT02-007
 * @contract API-FIL-03 (read)
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-PLT02-007-BE-01 | US-PLT02-007 | API-FIL-03 (read) | criteria none of its own (platform controls apply)
 * @class CacheHeaderPolicy
 * In plain words: Keeps one rule of the story (customers' videos and files arrive through the content delivery network) in one small place, so that the services stay short. In short: return headers that forbid shared caching (private, no store) and an expiry equal to the address life; forStaticFile returns a long cache life for versioned files only.
 * @dependencies NoStoreInterceptor (same rule for API answers) (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CacheHeaderPolicy {

  /**
   * @story US-PLT02-007  @contract API-FIL-03 (read)  @subtask ST-PLT02-007-BE-01
   * In plain words: forStaticFile of CacheHeaderPolicy for the story (customers' videos and files arrive through the content delivery network): follow the LLD slice 7; keep the method within 30 lines.
   * @dependencies none
   */
  forStaticFile(): void {
    // TODO: forStaticFile of CacheHeaderPolicy for the story (customers' videos and files arrive
    //       through the content delivery network): follow the LLD slice 7; keep the method within 30 lines.
  }

  /**
   * @story US-PLT02-007  @contract API-FIL-03 (read)  @subtask ST-PLT02-007-BE-01
   * In plain words: return headers that forbid shared caching (private, no store) and an expiry equal to the address life; forStaticFile returns a long cache life for versioned files only.
   * @dependencies NoStoreInterceptor (same rule for API answers) (other epic or framework)
   */
  forPrivateFile(): void {
    // TODO: Return headers that forbid shared caching (private, no store) and an expiry equal to the
    //       address life; forStaticFile returns a long cache life for versioned files only.
  }
}
