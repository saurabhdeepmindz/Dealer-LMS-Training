/**
 * @file    in-memory.fakes.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an in-memory OutboxEntryRepository for tests of the classes that use it. `add` with a `within` handle of a
 * rolled-back transaction is simulated by the test calling `discard()`.
 */
import { OutboxEntry } from '../../models/outbox-entry.model.js';
// @fix DEF-PLT-009
import type { UnitOfWork } from '../../services/transaction-helper.service.js';
import { OutboxEntryRepository } from './contract.js';
import { maskedReason } from './reason.js';

export class InMemoryOutboxEntryRepository extends OutboxEntryRepository {
  readonly entries = new Map<string, OutboxEntry>();
  private pending: OutboxEntry[] = [];
  readonly lastErrors = new Map<string, string>();

  /** An entry added "within" a transaction is only visible after `commit()`; `discard()` is the rollback. */
  override async add(entry: OutboxEntry, within?: UnitOfWork): Promise<void> {
    if (within) this.pending.push(entry);
    else this.entries.set(entry.id, entry);
  }

  commit(): void {
    for (const e of this.pending) this.entries.set(e.id, e);
    this.pending = [];
  }

  discard(): void {
    this.pending = [];
  }

  override async claimBatch(limit: number, now: Date, leaseSeconds: number): Promise<OutboxEntry[]> {
    const due = [...this.entries.values()]
      .filter((e) => e.status === 'new' && Date.parse(e.next_attempt_at) <= now.getTime())
      .sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at))
      .slice(0, limit);
    for (const e of due) {
      e.attempts += 1;
      e.next_attempt_at = new Date(now.getTime() + leaseSeconds * 1000).toISOString();
    }
    return due.map((e) => OutboxEntry.from({ ...e } as never));
  }

  override async markDone(id: string): Promise<void> {
    const e = this.entries.get(id);
    if (e) e.status = 'done';
  }

  override async markFailed(id: string, retryAt: Date | null, reason?: string): Promise<void> {
    const e = this.entries.get(id);
    if (!e) return;
    if (reason) this.lastErrors.set(id, maskedReason(reason));
    if (retryAt) e.next_attempt_at = retryAt.toISOString();
    else e.status = 'failed';
  }
}
