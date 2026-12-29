/**
 * @file    database.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: OutboxEntryRepository on the database, as ObjectionJS queries on Knex. Values go as bindings only.
 * The worker role that calls claimBatch reads across tenants (it is the one role that bypasses the row-level policy).
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { Knex } from 'knex';
import { columnsOf } from '../../services/tenant-database.service.js';
import type { TenantDatabase } from '../../services/tenant-database.service.js';
import { OutboxEntry } from '../../models/outbox-entry.model.js';
import type { OutboxRow } from '../../models/outbox-entry.model.js';
// @fix DEF-PLT-009
import type { UnitOfWork } from '../../services/transaction-helper.service.js';
import { OutboxEntryRepository } from './contract.js';
import { maskedReason } from './reason.js';

const COLUMNS = ['id', 'tenant_id', 'effect', 'payload', 'status', 'attempts', 'next_attempt_at', 'created_at'];
const MAX_BATCH = 500;
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();

export class DatabaseOutboxEntryRepository extends OutboxEntryRepository {
  /** The processor serves every tenant, so claiming and marking run on the jobs connection. */
  constructor(private readonly db: TenantDatabase, private readonly jobs: Knex) {
    super();
  }

  override async add(entry: OutboxEntry, within?: UnitOfWork): Promise<void> {
    const row = { id: entry.id, tenant_id: entry.tenant_id, effect: entry.effect, payload: JSON.stringify(entry.payload), status: entry.status, attempts: entry.attempts, next_attempt_at: entry.next_attempt_at, created_at: entry.created_at };
    if (within) {
      // the handle is the open transaction of the caller: the row is written on it through ObjectionJS
      // @fix DEF-PLT-009
      await OutboxEntry.query(within as unknown as Knex.Transaction).insert(row as never);
      return;
    }
    await this.db.run(async (trx) => {
      await OutboxEntry.query(trx).insert(row as never);
    });
  }

  override async claimBatch(limit: number, now: Date, leaseSeconds: number): Promise<OutboxEntry[]> {
    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_BATCH) throw new Error('Outbox claim: the batch size must be a whole number from 1 to 500');
    if (!Number.isFinite(leaseSeconds) || leaseSeconds <= 0) throw new Error('Outbox claim: the lease must be positive');
    const leaseEnds = new Date(now.getTime() + leaseSeconds * 1000);
    const due = this.jobs(OutboxEntry.tableName).select('id').where('status', 'new').where('next_attempt_at', '<=', now.toISOString()).orderBy('created_at').limit(limit).forUpdate().skipLocked();
    const rows = await OutboxEntry.query(this.jobs)
      .patch({ attempts: this.jobs.raw('attempts + 1'), next_attempt_at: leaseEnds.toISOString() } as never)
      .whereIn('id', due as never)
      .returning(COLUMNS);
    return (rows as unknown as Record<string, unknown>[]).map((r) =>
      OutboxEntry.from({
        ...columnsOf(r),
        payload: typeof r.payload === 'string' ? JSON.parse(r.payload) : r.payload,
        next_attempt_at: iso(r.next_attempt_at),
        created_at: iso(r.created_at),
      } as unknown as OutboxRow),
    );
  }

  override async markDone(id: string): Promise<void> {
    await OutboxEntry.query(this.jobs).patch({ status: 'done' } as never).where('id', id);
  }

  override async markFailed(id: string, retryAt: Date | null, reason?: string): Promise<void> {
    const change = { ...(retryAt ? { next_attempt_at: retryAt.toISOString() } : { status: 'failed' }), ...(reason ? { last_error: maskedReason(reason) } : {}) };
    await OutboxEntry.query(this.jobs).patch(change as never).where('id', id);
  }
}
