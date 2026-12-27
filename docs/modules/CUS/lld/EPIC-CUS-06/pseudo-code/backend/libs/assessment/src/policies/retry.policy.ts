/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/retry.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-15
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS06-007-BE-15 | US-CUS06-007 | none | criteria AC-SEC-CUS-15-01
 * @class RetryPolicy
 * In plain words: Decides how many tries are left.
 * @dependencies TriesUsedException (ST-CUS06-002-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetryPolicy {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-15
   * In plain words: works out the tries left from the tenant rule
   * @dependencies none
   */
  triesLeft(): void {
    // TODO: 1 With no limit set (default, K-D21) return unlimited; with a limit return the limit minus
    //       the attempts used, never below 0.
    // TODO: 2 Wait time between tries is a tenant setting that is off by default (P-1); when set,
    //       return the time left as well.
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-15
   * In plain words: throw TriesUsedException when a limit is set and the attempts used reach it; no limit means unlimited retakes (K-D21, a limit is a tenant setting, off for the first tenant).
   * @dependencies TriesUsedException (ST-CUS06-002-BE-05)
   */
  assertTriesLeft(): void {
    // TODO: Throw TriesUsedException when a limit is set and the attempts used reach it; no limit
    //       means unlimited retakes (K-D21, a limit is a tenant setting, off for the first tenant).
  }
}
