/**
 * @file    database.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: IdempotencyRecordRepository on the database, through the small SqlRunner door. Values go as bindings only;
 * the table is unique on tenant, caller, route and key, so a second identical request cannot be saved.
 */
import type { SqlRunner } from '@libs/database';
import { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import type { IdempotencyRow } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';

const COLUMNS = 'id, tenant_id, "key", route, caller_id, result_status, result_body_ref, created_at';

export class DatabaseIdempotencyRecordRepository extends IdempotencyRecordRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async find(tenantId: string, callerId: string, route: string, key: string): Promise<IdempotencyRecord | undefined> {
    const res = await this.db.query<Record<string, unknown>>(
      `SELECT ${COLUMNS} FROM idempotency_record WHERE tenant_id = $1 AND caller_id = $2 AND route = $3 AND "key" = $4`,
      [tenantId, callerId, route, key],
    );
    const row = res.rows[0];
    return row ? IdempotencyRecord.from({ ...row, created_at: new Date(row.created_at as string | Date).toISOString() } as unknown as IdempotencyRow) : undefined;
  }

  override async save(record: IdempotencyRecord): Promise<boolean> {
    const res = await this.db.query(
      `INSERT INTO idempotency_record (${COLUMNS}) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (tenant_id, caller_id, route, "key") DO NOTHING`,
      [record.id, record.tenant_id, record.key, record.route, record.caller_id, record.result_status, record.result_body_ref, record.created_at],
    );
    return res.rowCount === 1;
  }

  override async purgeOlderThan(cutoff: Date): Promise<number> {
    const res = await this.db.query('DELETE FROM idempotency_record WHERE created_at < $1', [cutoff.toISOString()]);
    return res.rowCount ?? 0;
  }
}
