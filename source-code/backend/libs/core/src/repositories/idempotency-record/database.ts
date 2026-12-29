/**
 * @file    database.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: IdempotencyRecordRepository on the database, as ObjectionJS queries on Knex. Values go as bindings only;
 * the table is unique on tenant, caller, route and key, so a second identical request cannot be saved.
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { Knex } from 'knex';
import { columnsOf } from '@libs/database';
import type { TenantDatabase } from '@libs/database';
import { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import type { IdempotencyRow } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';

const COLUMNS = ['id', 'tenant_id', 'key', 'route', 'caller_id', 'result_status', 'result_body_ref', 'created_at', 'request_hash'];

export class DatabaseIdempotencyRecordRepository extends IdempotencyRecordRepository {
  /** The purge covers every tenant, so it runs on the jobs connection, never on the request connection. */
  constructor(private readonly db: TenantDatabase, private readonly jobs: Knex) {
    super();
  }

  override async find(tenantId: string, callerId: string, route: string, key: string): Promise<IdempotencyRecord | undefined> {
    return this.db.run(async (trx) => {
      const row = await IdempotencyRecord.query(trx).select(COLUMNS).where('tenant_id', tenantId).where('caller_id', callerId).where('route', route).where('key', key).first();
      if (!row) return undefined;
      const r = columnsOf(row);
      return IdempotencyRecord.from({ ...r, created_at: new Date(r.created_at as string | Date).toISOString() } as unknown as IdempotencyRow);
    });
  }

  override async save(record: IdempotencyRecord): Promise<boolean> {
    const row = Object.fromEntries(COLUMNS.map((c) => [c, (record as unknown as Record<string, unknown>)[c] ?? null]));
    return this.db.run(async (trx) => {
      const written = await trx(IdempotencyRecord.tableName).insert(row).onConflict(['tenant_id', 'caller_id', 'route', 'key']).ignore().returning('id');
      return written.length === 1;
    });
  }

  override async purgeOlderThan(cutoff: Date): Promise<number> {
    return IdempotencyRecord.query(this.jobs).delete().where('created_at', '<', cutoff.toISOString());
  }
}
