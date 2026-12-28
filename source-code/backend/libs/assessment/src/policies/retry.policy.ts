/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/policies/retry.policy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-15
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind policy
 */
import { TriesUsedException } from '../errors/tries-used.exception.js';

/** What triesLeft needs: the tenant's limit (null for none), the attempts used, and, only when the tenant set a wait between tries, the wait and the two times. */
export interface TriesInput {
  readonly triesLimit: number | null;
  readonly used: number;
  readonly retryWaitMinutes?: number | null;
  readonly lastEndedAtMs?: number;
  readonly nowMs?: number;
}

/** The tries left: `left` is null when the tenant set no limit; `waitLeftSeconds` is 0 when no wait is set or it is over. */
export interface TriesLeft {
  readonly unlimited: boolean;
  readonly left: number | null;
  readonly waitLeftSeconds: number;
}

const whole = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v);

const assertInput = (limit: number | null, used: number): void => {
  if (!whole(used) || used < 0) throw new RangeError('RetryPolicy: the number of attempts used cannot be real');
  if (limit !== null && (!whole(limit) || limit < 1)) throw new RangeError('RetryPolicy: the limit of tries cannot be real');
};

/**
 * Class RTM: ST-CUS06-007-BE-15 | US-CUS06-007 | none | criteria AC-SEC-CUS-15-01
 * @class RetryPolicy
 * In plain words: Decides how many tries are left. With no limit set (the default, K-D21) retakes are unlimited; with a limit the tries left are the limit minus the attempts used, never below 0. The wait between tries is a tenant setting that is off by default (P-1); when it is set, the seconds left are given as well. assertTriesLeft refuses a new attempt with TriesUsedException (409) when a limit is set and reached.
 * @dependencies TriesUsedException (ST-CUS06-002-BE-05)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class RetryPolicy {
  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-15
   * In plain words: the tries left, and the wait left when the tenant set one.
   */
  triesLeft(input: TriesInput): TriesLeft {
    assertInput(input.triesLimit, input.used);
    const waitLeftSeconds = this.waitLeft(input);
    if (input.triesLimit === null) return { unlimited: true, left: null, waitLeftSeconds };
    return { unlimited: false, left: Math.max(0, input.triesLimit - input.used), waitLeftSeconds };
  }

  /**
   * @story US-CUS06-007  @contract none  @subtask ST-CUS06-007-BE-15
   * In plain words: refuses a new attempt when a limit is set and the attempts used reach it.
   * @dependencies TriesUsedException (ST-CUS06-002-BE-05)
   */
  assertTriesLeft(triesLimit: number | null, used: number): void {
    assertInput(triesLimit, used);
    if (triesLimit !== null && used >= triesLimit) throw new TriesUsedException('limit of tries reached');
  }

  private waitLeft(input: TriesInput): number {
    const minutes = input.retryWaitMinutes;
    if (!minutes || input.lastEndedAtMs === undefined || input.nowMs === undefined) return 0;
    const leftMs = input.lastEndedAtMs + minutes * 60_000 - input.nowMs;
    return leftMs > 0 ? Math.ceil(leftMs / 1000) : 0;
  }
}
