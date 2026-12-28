/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/pass-mark.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-14
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */

const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

const assertCounts = (correctCount: number, questionCount: number): void => {
  if (!whole(correctCount) || !whole(questionCount) || questionCount < 1 || correctCount < 0 || correctCount > questionCount) throw new RangeError('PassMarkPolicy: the counts cannot be real');
};

/**
 * Class RTM: ST-CUS06-007-BE-14 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-03
 * @class PassMarkPolicy
 * In plain words: The one place that decides pass or not passed. It takes the number correct, the number of questions and the pass mark copied into the attempt at the start; a skipped question is not in the number correct, so it counts as wrong (FR-029.1). The decision uses the exact figure (no rounding), so 69.5 percent never passes a mark of 70; a later change of the tenant setting never changes a stored result.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PassMarkPolicy {
  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-14
   * In plain words: passed when the correct share is at or above the pass mark.
   */
  isPassed(correctCount: number, questionCount: number, passMarkPct: number): boolean {
    assertCounts(correctCount, questionCount);
    if (!whole(passMarkPct) || passMarkPct < 1 || passMarkPct > 100) throw new RangeError('PassMarkPolicy: the pass mark cannot be real');
    return correctCount * 100 >= passMarkPct * questionCount;
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-14
   * In plain words: the percent as a whole number, worked out from the counts on the server; it is never taken from the device (AC-SEC-CUS-14-04).
   */
  percentOf(correctCount: number, questionCount: number): number {
    assertCounts(correctCount, questionCount);
    return Math.round((correctCount * 100) / questionCount);
  }
}
