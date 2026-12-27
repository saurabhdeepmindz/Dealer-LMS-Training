/**
 * @lld EPIC-INT-01 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-01/LLD-EPIC-INT-01-public-api-keys-webhooks-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-01/pseudo-code/libs/integrations/src/services/key-rate-limiter.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT01-008-BE-03
 * @story US-INT01-008
 * @contract none
 * @slice 8  @action RateLimiter, RequestLimitsPolicy, CachePort  @kind service
 */

/**
 * Class RTM: ST-INT01-008-BE-03 | US-INT01-008 | none | criteria none of its own (platform controls apply)
 * @class KeyRateLimiter
 * @owasp A04 AC-SEC-INT01-X-11
 * Control (A04): Calls above the key's rate, page size above the maximum or a request above the size limit are refused or limited [Reuse RateLimiter.hit (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: A call with a key is checked for tenant, allowed action and call rate, and is counted (Later phase). In short: window of the key's own rate per minute (RateLimiter.hit with the key id); above it the call is refused with 429 and the rate-limit headers.
 * @dependencies RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); UsageCounter.recordAccepted (ST-INT01-008-BE-04); UsageCounter.recordRefused (ST-INT01-008-BE-04); RateLimiter.peek (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class KeyRateLimiter {

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-03
   * In plain words: window of the key's own rate per minute (RateLimiter.hit with the key id); above it the call is refused with 429 and the rate-limit headers.
   * @dependencies RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); RequestLimitsPolicy.assertWithin (LLD-EPIC-PLT-01, ST-PLT01-007-BE-03); UsageCounter.recordAccepted (ST-INT01-008-BE-04); UsageCounter.recordRefused (ST-INT01-008-BE-04)
   */
  hit(): void {
    // TODO: 1 Window of the key's own rate per minute (RateLimiter.hit with the key id); above it the
    //       call is refused with 429 and the rate-limit headers.
    // TODO: 2 Page size above 100 or a body above the limit is refused
    //       (RequestLimitsPolicy.assertWithin).
    // TODO: 3 UsageCounter.recordAccepted raises the use count and last used time; recordRefused
    //       counts a refused call separately.
  }

  /**
   * @story US-INT01-008  @contract none  @subtask ST-INT01-008-BE-03
   * In plain words: read the window counter of the key (RateLimiter.peek) and subtract it from the key's rate.
   * @dependencies RateLimiter.peek (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01)
   */
  remaining(): void {
    // TODO: 1 Read the window counter of the key (RateLimiter.peek) and subtract it from the key's
    //       rate.
    // TODO: 2 Return the number left and the seconds until the window ends, for the headers
    //       X-RateLimit-Limit and X-RateLimit-Remaining (names suggested).
  }
}
