/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/policies/code-attempts.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-06
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS01-004-BE-06 | US-CUS01-004 | API-AUTH-02 | criteria AC-SEC-CUS-04-02
 * @class CodeAttemptsPolicy
 * @owasp A07 AC-SEC-CUS-04-02
 * Control (A07): Code requests over the limit are refused with the standard error that does not say whether the number has an account [Reuse RateLimiter.hit (LLD-EPIC-PLT-01)]
 * In plain words: Holds the limits of the one-time code: how soon a new code may be asked and how many wrong tries lock it.
 * @dependencies OneTimeCodeConfig (ST-CUS01-004-BE-11); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); CodeRateLimitedException (ST-CUS01-004-BE-10); OneTimeCodeRepository.addTry (ST-CUS01-004-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CodeAttemptsPolicy {

  /**
   * @story US-CUS01-004  @contract API-AUTH-02  @subtask ST-CUS01-004-BE-06
   * In plain words: refuses a code request that comes too soon or too often
   * @dependencies OneTimeCodeConfig (ST-CUS01-004-BE-11); RateLimiter.hit (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); CodeRateLimitedException (ST-CUS01-004-BE-10)
   */
  assertCanRequest(): void {
    // TODO: 1 Read the wait and the hourly limit from OneTimeCodeConfig.
    // TODO: 2 30 seconds since the last request for the number and 5 an hour (RateLimiter.hit on the
    //       number hash).
    // TODO: 3 Over a limit: throw CodeRateLimitedException with the wait left; the body is the same
    //       whether or not the number has an account.
  }

  /**
   * @story US-CUS01-004  @contract API-AUTH-02  @subtask ST-CUS01-004-BE-06
   * In plain words: adds one wrong try and locks the code at the limit
   * @dependencies OneTimeCodeRepository.addTry (ST-CUS01-004-BE-09); OneTimeCodeConfig (ST-CUS01-004-BE-11)
   */
  recordWrong(): void {
    // TODO: 1 OneTimeCodeRepository.addTry; when tries reach the limit in OneTimeCodeConfig set
    //       locked_until.
    // TODO: 2 Return the tries left.
  }

  /**
   * @story US-CUS01-004  @contract API-AUTH-02  @subtask ST-CUS01-004-BE-06
   * In plain words: says whether the code is locked now
   * @dependencies none
   */
  isLocked(): void {
    // TODO: True when locked_until is later than now (use the shared day and time helper); false
    //       otherwise.
  }
}
