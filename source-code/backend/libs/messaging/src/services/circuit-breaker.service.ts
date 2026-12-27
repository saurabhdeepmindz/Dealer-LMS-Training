/**
 * @file    circuit-breaker.service.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/circuit-breaker.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-05
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CircuitBreaker: allow, recordSuccess, recordFailure. Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Used by the client; state is kept per target.
 */

/** The settings of the breaker, read by the caller from SecurityConfig.retry() (never written in this file). */
export interface BreakerSettings {
  readonly failureThreshold: number;
  readonly openSeconds: number;
}

type State = { failures: number; openUntil: number };
const isWhole = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 1;
const MS_PER_SECOND = 1000;

/**
 * CircuitBreaker: allow, recordSuccess, recordFailure. Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: one breaker for each destination name. After the stated number of failures in a row it stops
 * further calls for the stated time, then lets one trial call through; a success closes it, a failure opens it again. A trial whose result never
 * comes back is given up after the same time, and another trial may go.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-05
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-05
 * @contract none
 * @ac       AC-US-PLT01-016-03
 * @owasp A10 AC-SEC-PLT-62
 * @dependencies none (framework only)
 */
export class CircuitBreaker {
  private readonly states = new Map<string, State>();

  constructor(
    private readonly settings: BreakerSettings,
    private readonly now: () => number = () => Date.now(),
  ) {
    if (!isWhole(settings?.failureThreshold) || !isWhole(settings?.openSeconds)) {
      throw new Error('CircuitBreaker: the settings must be whole numbers from 1');
    }
  }

  /**
   * CircuitBreaker.allow: true when a call may go to the destination now.
   * In plain words: closed means yes; open means no until the time is up; then exactly one trial call is allowed.
   *
   * @story    US-PLT01-016
   * @subtask  ST-PLT01-016-BE-05
   * @contract none
   * @ac       AC-US-PLT01-016-03
   */
  allow(key: string): boolean {
    const s = this.states.get(key);
    if (s === undefined || s.openUntil === 0) return true;
    if (this.now() < s.openUntil) return false;
    s.openUntil = this.now() + this.settings.openSeconds * MS_PER_SECOND; // the trial: nobody else passes until it is over
    return true;
  }

  /** A call came back well: the breaker closes and the count of failures starts again. */
  recordSuccess(key: string): void {
    this.states.delete(key);
  }

  /** A call failed for good (retries used up): counts it; at the stated number, or after a failed trial, opens. */
  recordFailure(key: string): void {
    const s = this.states.get(key) ?? { failures: 0, openUntil: 0 };
    s.failures += 1;
    if (s.failures >= this.settings.failureThreshold) s.openUntil = this.now() + this.settings.openSeconds * MS_PER_SECOND;
    this.states.set(key, s);
  }
}
