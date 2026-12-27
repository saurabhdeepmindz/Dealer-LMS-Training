/**
 * @file    in-memory.fakes.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an in-memory IdempotencyRecordRepository for tests of the classes that use it.
 */
import type { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';

const keyOf = (tenantId: string, callerId: string, route: string, key: string): string => JSON.stringify([tenantId, callerId, route, key]);

export class InMemoryIdempotencyRecordRepository extends IdempotencyRecordRepository {
  readonly rows = new Map<string, IdempotencyRecord>();

  override async find(tenantId: string, callerId: string, route: string, key: string): Promise<IdempotencyRecord | undefined> {
    return this.rows.get(keyOf(tenantId, callerId, route, key));
  }

  override async save(record: IdempotencyRecord): Promise<boolean> {
    const k = keyOf(record.tenant_id as string, record.caller_id, record.route, record.key);
    if (this.rows.has(k)) return false;
    this.rows.set(k, record);
    return true;
  }

  override async purgeOlderThan(cutoff: Date): Promise<number> {
    let removed = 0;
    for (const [k, r] of this.rows) {
      if (Date.parse(r.created_at) < cutoff.getTime()) {
        this.rows.delete(k);
        removed += 1;
      }
    }
    return removed;
  }
}
