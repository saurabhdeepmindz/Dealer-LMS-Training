/**
 * @file    retry.policy.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/policies/retry.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-04
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RetryPolicy: nextDelay, canRetry. Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Used by the client and by the outbox worker.
 */

/** The settings of the policy, read by the caller from SecurityConfig.retry() (never written in this file). */
export interface RetrySettings {
  readonly maxAttempts: number;
  readonly baseDelayMs: number;
  readonly maxDelayMs: number;
}

const isWhole = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 1;
/** Doubling past this many steps already exceeds any sensible largest wait; it only keeps the arithmetic finite. */
const LAST_DOUBLING_STEP = 30;

/**
 * RetryPolicy: nextDelay, canRetry. Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: `attempt` is the number of attempts already made. The wait before the next one doubles each time
 * from the base wait and never passes the largest wait; after the stated number of attempts there is no next one.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-04
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-04
 * @contract none
 * @ac       AC-US-PLT01-016-03
 * @owasp A10 AC-SEC-PLT-62
 * @dependencies none (framework only)
 */
export class RetryPolicy {
  constructor(private readonly settings: RetrySettings) {
    const { maxAttempts, baseDelayMs, maxDelayMs } = settings ?? ({} as RetrySettings);
    if (!isWhole(maxAttempts) || !isWhole(baseDelayMs) || !isWhole(maxDelayMs) || baseDelayMs > maxDelayMs) {
      throw new Error('RetryPolicy: the settings must be whole numbers from 1, with the first wait not above the largest');
    }
  }

  /**
   * RetryPolicy.nextDelay: the wait in milliseconds before the next attempt.
   * In plain words: doubles from the base wait, stops growing at the largest wait; throws when no attempt is left.
   *
   * @story    US-PLT01-016
   * @subtask  ST-PLT01-016-BE-04
   * @contract none
   * @ac       AC-US-PLT01-016-03
   */
  nextDelay(attempt: number): number {
    if (!this.canRetry(attempt)) throw new Error('RetryPolicy: there is no next attempt');
    const steps = Math.min(attempt - 1, LAST_DOUBLING_STEP);
    return Math.min(this.settings.maxDelayMs, this.settings.baseDelayMs * 2 ** steps);
  }

  /** True while the attempts made so far are fewer than the stated number. */
  canRetry(attempt: number): boolean {
    return isWhole(attempt) && attempt < this.settings.maxAttempts;
  }
}
