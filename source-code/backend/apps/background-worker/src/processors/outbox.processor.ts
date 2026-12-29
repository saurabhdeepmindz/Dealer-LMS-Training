/**
 * @file    outbox.processor.ts
 * @module  BackgroundWorker
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/background-worker/src/processors/outbox.processor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-006-BE-06
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutboxProcessor: run. All-or-nothing actions and effects after commit. In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 */

import type { OutboxEntry, OutboxEntryRepository } from '@libs/database';
import type { DispatchableEntry } from '@libs/messaging';

/** What the processor needs from OutboxDispatcher, RetryPolicy and SecurityEventEmitter (structural). */
export interface OutboxProcessorDependencies {
  readonly repository: OutboxEntryRepository;
  readonly dispatcher: { dispatch(entry: DispatchableEntry): Promise<void>; deadLetter?(entry: DispatchableEntry): Promise<void> };
  readonly retry: { canRetry(attempt: number): boolean; nextDelay(attempt: number): number };
  readonly events: { emit(kind: string, detail?: { tenant?: string; route?: string }): void };
  /** From configuration, not from the code. */
  readonly batchSize: number;
  readonly leaseSeconds: number;
  readonly now?: () => Date;
}

export interface OutboxRunResult {
  readonly claimed: number;
  readonly done: number;
  readonly retried: number;
  readonly gaveUp: number;
}

const GAVE_UP_EVENT = 'outbox_gave_up';
const DEAD_LETTER_FAILED_EVENT = 'outbox_dead_letter_failed';

/**
 * OutboxProcessor: run. All-or-nothing actions and effects after commit.
 * In plain words: Helps the platform keep this promise: Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened ...
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-06
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-06
 * @contract none
 * @ac       AC-US-PLT01-006-02
 * @dependencies OutboxEntryRepository.claimBatch, OutboxDispatcher.dispatch, RetryPolicy.nextDelay
 */
export class OutboxProcessor {
  constructor(private readonly deps: OutboxProcessorDependencies) {}

  /**
   * One pass: claims a batch (a row lock that skips rows other workers hold), hands each entry to the dispatcher, marks it done, or
   * schedules the retry with a growing wait; after the stated number of tries it gives up and raises a security-event line
   * (the kind and the tenant only; the error text never goes into the line). One failing entry does not stop the others.
   */
  async run(): Promise<OutboxRunResult> {
    const { repository, batchSize, leaseSeconds } = this.deps;
    const now = (this.deps.now ?? (() => new Date()))();
    const batch = await repository.claimBatch(batchSize, now, leaseSeconds);
    const result = { claimed: batch.length, done: 0, retried: 0, gaveUp: 0 };
    for (const entry of batch) {
      const outcome = await this.handle(entry, now);
      result[outcome] += 1;
    }
    return result;
  }

  private async handle(entry: OutboxEntry, now: Date): Promise<'done' | 'retried' | 'gaveUp'> {
    const { repository, dispatcher, retry, events } = this.deps;
    try {
      await dispatcher.dispatch(entry);
      await repository.markDone(entry.id);
      return 'done';
    } catch (error) {
      // Kept with the entry (the repository masks it); it never goes into an event line.
      const reason = error instanceof Error ? `${error.name}: ${error.message}` : 'unknown failure';
      if (retry.canRetry(entry.attempts)) {
        await repository.markFailed(entry.id, new Date(now.getTime() + retry.nextDelay(entry.attempts)), reason);
        return 'retried';
      }
      await repository.markFailed(entry.id, null, reason);
      events.emit(GAVE_UP_EVENT, { tenant: entry.tenant_id });
      await this.deadLetter(entry);
      return 'gaveUp';
    }
  }

  /** The owner of the effect may react to a given-up entry (for example to withdraw a code that was never sent); its failure is only a security event. */
  private async deadLetter(entry: OutboxEntry): Promise<void> {
    try {
      await this.deps.dispatcher.deadLetter?.(entry);
    } catch {
      this.deps.events.emit(DEAD_LETTER_FAILED_EVENT, { tenant: entry.tenant_id });
    }
  }
}
