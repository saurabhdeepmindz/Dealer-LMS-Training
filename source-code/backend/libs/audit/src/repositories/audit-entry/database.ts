/**
 * @file    database.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: AuditEntryRepository on the database, through the small SqlRunner door. Only insert and select: no statement here
 * changes or removes an entry. Every statement names the tenant; values go as bindings only; reading the last entry takes a
 * per-tenant lock first so the chain cannot fork.
 */
import type { SqlRunner } from '@libs/database';
import { AuditEntry } from '../../models/audit-entry.model.js';
import type { AuditEntryRow } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import type { AuditRange } from './contract.js';

const COLUMNS = 'id, tenant_id, unit_id, kind, actor_id, what, result, occurred_at, prev_hash, hash';
const toEntry = (row: Record<string, unknown>): AuditEntry =>
  AuditEntry.from({ ...row, unit_id: (row.unit_id as string | null) ?? null, occurred_at: new Date(row.occurred_at as string | Date).toISOString() } as unknown as AuditEntryRow);

export class DatabaseAuditEntryRepository extends AuditEntryRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async append(e: AuditEntry): Promise<void> {
    await this.db.query(`INSERT INTO audit_entry (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, [
      e.id, e.tenant_id, e.unit_id ?? null, e.kind, e.actor_id, e.what, e.result, e.occurred_at, e.prev_hash, e.hash,
    ]);
  }

  override async last(tenantId: string): Promise<AuditEntry | undefined> {
    await this.db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`audit_entry:${tenantId}`]);
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM audit_entry WHERE tenant_id = $1 ORDER BY occurred_at DESC, id DESC LIMIT 1`, [tenantId]);
    return res.rows[0] ? toEntry(res.rows[0]) : undefined;
  }

  override async range(tenantId: string, range: AuditRange = {}): Promise<AuditEntry[]> {
    const bindings: unknown[] = [tenantId];
    let where = 'WHERE tenant_id = $1';
    if (range.from !== undefined) { bindings.push(range.from); where += ` AND occurred_at >= $${bindings.length}`; }
    if (range.to !== undefined) { bindings.push(range.to); where += ` AND occurred_at <= $${bindings.length}`; }
    let tail = '';
    if (range.limit !== undefined) { bindings.push(range.limit); tail = ` LIMIT $${bindings.length}`; }
    const res = await this.db.query<Record<string, unknown>>(`SELECT ${COLUMNS} FROM audit_entry ${where} ORDER BY occurred_at, id${tail}`, bindings);
    return res.rows.map(toEntry);
  }
}
