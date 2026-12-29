/**
 * @file    database.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: AuditEntryRepository on the database, as ObjectionJS queries on Knex. Only insert and select: no statement here
 * changes or removes an entry. Every statement names the tenant; values go as bindings only; reading the last entry takes a
 * per-tenant lock first so the chain cannot fork.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { AuditEntry } from '../../models/audit-entry.model.js';
import type { AuditEntryRow } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import type { AuditRange } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'unit_id', 'kind', 'actor_id', 'what', 'result', 'occurred_at', 'prev_hash', 'hash'];
const toEntry = (row: object): AuditEntry => {
  const r = columnsOf(row);
  return AuditEntry.from({ ...r, unit_id: (r.unit_id as string | null) ?? null, occurred_at: new Date(r.occurred_at as string | Date).toISOString() } as unknown as AuditEntryRow);
};

export class DatabaseAuditEntryRepository extends AuditEntryRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async append(e: AuditEntry): Promise<void> {
    // A plain copy: the entry is frozen and the query builder writes on what it is given.
    const row = { id: e.id, tenant_id: e.tenant_id, unit_id: e.unit_id ?? null, kind: e.kind, actor_id: e.actor_id, what: e.what, result: e.result, occurred_at: e.occurred_at, prev_hash: e.prev_hash, hash: e.hash };
    await this.db.run(async (trx) => {
      await AuditEntry.query(trx).insert(row as never);
    });
  }

  override async last(tenantId: string): Promise<AuditEntry | undefined> {
    return this.db.run(async (trx) => {
      await trx.raw('SELECT pg_advisory_xact_lock(hashtext(?))', [`audit_entry:${tenantId}`]);
      const row = await AuditEntry.query(trx).select(COLUMNS).where('tenant_id', tenantId).orderBy('occurred_at', 'desc').orderBy('id', 'desc').limit(1).first();
      return row ? toEntry(row) : undefined;
    });
  }

  override async range(tenantId: string, range: AuditRange = {}): Promise<AuditEntry[]> {
    return this.db.run(async (trx) => {
      const query = AuditEntry.query(trx).select(COLUMNS).where('tenant_id', tenantId);
      if (range.from !== undefined) query.where('occurred_at', '>=', range.from);
      if (range.to !== undefined) query.where('occurred_at', '<=', range.to);
      query.orderBy('occurred_at').orderBy('id');
      if (range.limit !== undefined) query.limit(range.limit);
      return (await query).map(toEntry);
    });
  }
}
