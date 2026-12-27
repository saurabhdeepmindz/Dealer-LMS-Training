/**
 * @file    database.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: OutboxEntryRepository on the database, through the small SqlRunner door. Values go as bindings only.
 * The worker role that calls claimBatch reads across tenants (it is the one role that bypasses the row-level policy).
 */
import { OutboxEntry } from '../../models/outbox-entry.model.js';
import type { OutboxRow } from '../../models/outbox-entry.model.js';
import type { SqlRunner } from '../../sql-runner.js';
import { OutboxEntryRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, effect, payload, status, attempts, next_attempt_at, created_at';
const MAX_BATCH = 500;
const iso = (v: unknown): string => new Date(v as string | Date).toISOString();

export class DatabaseOutboxEntryRepository extends OutboxEntryRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async add(entry: OutboxEntry, within?: SqlRunner): Promise<void> {
    await (within ?? this.db).query(
      `INSERT INTO outbox_entry (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [entry.id, entry.tenant_id, entry.effect, JSON.stringify(entry.payload), entry.status, entry.attempts, entry.next_attempt_at, entry.created_at],
    );
  }

  override async claimBatch(limit: number, now: Date, leaseSeconds: number): Promise<OutboxEntry[]> {
    if (!Number.isInteger(limit) || limit < 1 || limit > MAX_BATCH) throw new Error('Outbox claim: the batch size must be a whole number from 1 to 500');
    if (!Number.isFinite(leaseSeconds) || leaseSeconds <= 0) throw new Error('Outbox claim: the lease must be positive');
    const leaseEnds = new Date(now.getTime() + leaseSeconds * 1000);
    const res = await this.db.query<Record<string, unknown>>(
      `UPDATE outbox_entry SET attempts = attempts + 1, next_attempt_at = $3 WHERE id IN (` +
        `SELECT id FROM outbox_entry WHERE status = 'new' AND next_attempt_at <= $1 ORDER BY created_at LIMIT $2 FOR UPDATE SKIP LOCKED) RETURNING ${COLUMNS}`,
      [now.toISOString(), limit, leaseEnds.toISOString()],
    );
    return res.rows.map((r) =>
      OutboxEntry.from({
        ...r,
        payload: typeof r.payload === 'string' ? JSON.parse(r.payload) : r.payload,
        next_attempt_at: iso(r.next_attempt_at),
        created_at: iso(r.created_at),
      } as unknown as OutboxRow),
    );
  }

  override async markDone(id: string): Promise<void> {
    await this.db.query(`UPDATE outbox_entry SET status = 'done' WHERE id = $1`, [id]);
  }

  override async markFailed(id: string, retryAt: Date | null): Promise<void> {
    if (retryAt) await this.db.query('UPDATE outbox_entry SET next_attempt_at = $2 WHERE id = $1', [id, retryAt.toISOString()]);
    else await this.db.query(`UPDATE outbox_entry SET status = 'failed' WHERE id = $1`, [id]);
  }
}
