/**
 * @file    fail-closed-runner.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/fail-closed-runner.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-04
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FailClosedRunner: run. Limits and fail-closed checks. In plain words: Wrap any new security check in run(check) so an error means refuse.
 */

import { CheckFailedException } from '../errors/check-failed.exception.js';

/** The answer of a run: the check's value, or a plain refusal with no detail. */
export type CheckOutcome<T> = { readonly allowed: true; readonly value: T } | { readonly allowed: false };

/** What the runner needs from SecurityEventEmitter. */
export interface FailureReporter {
  emit(kind: string, detail?: { tenant?: string; route?: string }): void;
}

export interface FailClosedOptions {
  /** Longest time a check may take, in milliseconds (a setting from `config/`). */
  readonly timeoutMs: number;
}

const TIMED_OUT = Symbol('check_timeout');

/**
 * FailClosedRunner: run. Limits and fail-closed checks.
 * In plain words: Wrap any new security check in run(check) so an error means refuse.
 * The outcome carries no message or cause; the detail goes only to the security-event line (kind and route, no personal value).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-04
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-04
 * @contract none
 * @ac       AC-US-PLT01-007-02
 * @owasp A04 AC-SEC-PLT-24
 * @dependencies SecurityEventEmitter.emit
 */
export class FailClosedRunner {
  constructor(
    private readonly reporter: FailureReporter,
    private readonly options: FailClosedOptions,
  ) {}

  /**
   * FailClosedRunner.run: Error inside a security check means refuse
   * In plain words: runs the check; a throw, a time-out or an empty result (undefined or null) is a refusal.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-04
   * @contract none
   * @ac       AC-US-PLT01-007-02
   * @dependencies SecurityEventEmitter.emit
   */
  async run<T>(check: () => T | Promise<T>, detail: { tenant?: string; route?: string } = {}): Promise<CheckOutcome<T>> {
    let value: T | typeof TIMED_OUT;
    try {
      value = await this.withTimeout(check);
    } catch {
      return this.refuse('check_failed', detail);
    }
    if (value === TIMED_OUT) return this.refuse('check_timeout', detail);
    if (value === undefined || value === null) return this.refuse('check_empty', detail);
    return { allowed: true, value };
  }

  /**
   * FailClosedRunner.runOrThrow: the value of the check, or CheckFailedException (403) when run would refuse.
   * In plain words: for a guard that wants the refusal as an error and not as an outcome.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-04
   * @contract none
   * @ac       AC-US-PLT01-007-02
   */
  async runOrThrow<T>(check: () => T | Promise<T>, detail: { tenant?: string; route?: string } = {}): Promise<T> {
    const outcome = await this.run(check, detail);
    if (!outcome.allowed) throw new CheckFailedException();
    return outcome.value;
  }

  private async withTimeout<T>(check: () => T | Promise<T>): Promise<T | typeof TIMED_OUT> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const limit = new Promise<typeof TIMED_OUT>((resolve) => {
      timer = setTimeout(() => resolve(TIMED_OUT), this.options.timeoutMs);
    });
    try {
      return await Promise.race([Promise.resolve().then(check), limit]);
    } finally {
      clearTimeout(timer);
    }
  }

  private refuse(kind: string, detail: { tenant?: string; route?: string }): CheckOutcome<never> {
    try {
      this.reporter.emit(kind, detail);
    } catch {
      /* the refusal stands even when the line cannot be written */
    }
    return { allowed: false };
  }
}
