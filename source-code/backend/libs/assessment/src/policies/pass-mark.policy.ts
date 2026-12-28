/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/pass-mark.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-007-BE-14
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-CUS06-007-BE-14 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-03
 * @class PassMarkPolicy
 * In plain words: The one place that decides pass or not passed.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PassMarkPolicy {

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-14
   * In plain words: tells whether a result reaches the pass mark
   * @dependencies none
   */
  isPassed(): void {
    // TODO: 1 Take correctCount and the pass mark copied into the attempt at the start; passed when
    //       percentOf is at or above the pass mark.
    // TODO: 2 Skipped counts as wrong because it is not in correctCount (FR-029.1); a later change of
    //       the tenant setting never changes a stored result.
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-14
   * In plain words: works out the percent from stored counts
   * @dependencies none
   */
  percentOf(): void {
    // TODO: Return correctCount * 100 / questionCount, rounded to a whole number; never take the
    //       percent from the device (AC-SEC-CUS-14-04).
  }
}
