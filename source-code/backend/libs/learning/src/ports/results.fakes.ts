/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/results.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-09
 * @story US-CUS02-004
 * @contract none (test)
 * @slice 4  @action new  @kind fake
 */
import type { ResultsInput, ResultsPort, RewardView, ScoreView } from './results.port.js';

/** What a test puts in the stand-in for one customer. */
export interface SeededResults {
  readonly scores?: readonly ScoreView[];
  readonly rewards?: readonly RewardView[];
}

/**
 * Class RTM: ST-CUS02-004-BE-09 | US-CUS02-004 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryResults
 * In plain words: A stand-in for ResultsPort, used by tests until the assessment and reward epics give the real classes. It holds the scores and rewards given to
 * `seed` per tenant and customer and answers an empty list for anyone else. `failNext` makes the next call fail once.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryResults implements ResultsPort {
  private readonly held = new Map<string, SeededResults>();
  private failure: Error | undefined;

  /** Fills the stand-in with the results of one customer in one tenant. */
  seed(tenantId: string, customerId: string, results: SeededResults): void {
    this.held.set(`${tenantId}|${customerId}`, results);
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async scoresFor(input: ResultsInput): Promise<readonly ScoreView[]> {
    this.throwIfTold();
    return (this.held.get(`${input.tenantId}|${input.customerId}`)?.scores ?? []).map((s) => ({ ...s }));
  }

  async rewardsFor(input: ResultsInput): Promise<readonly RewardView[]> {
    this.throwIfTold();
    return (this.held.get(`${input.tenantId}|${input.customerId}`)?.rewards ?? []).map((r) => ({ ...r }));
  }

  private throwIfTold(): void {
    if (!this.failure) return;
    const error = this.failure;
    this.failure = undefined;
    throw error;
  }
}
