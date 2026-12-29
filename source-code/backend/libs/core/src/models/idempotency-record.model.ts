/**
 * @file    idempotency-record.model.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/models/idempotency-record.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-05
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * IdempotencyRecord: (model). Status steps, repeated actions and threat notes. In plain words: Helps the platform keep this promise: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
 */

import { BaseModel } from '@libs/database';

/** The columns of one row, as the table holds them. */
export interface IdempotencyRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly key: string;
  readonly route: string;
  readonly caller_id: string;
  readonly result_status: number;
  readonly result_body_ref: string;
  readonly created_at: string;
  /** SHA-256 of the request; null for a file upload and for rows written before the column existed. */
  readonly request_hash?: string | null;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * IdempotencyRecord: (model). Status steps, repeated actions and threat notes.
 * In plain words: Helps the platform keep this promise: Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-05
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-05
 * @contract none
 * @ac       AC-US-PLT01-005-02
 * @dependencies none (framework only)
 */
export class IdempotencyRecord extends BaseModel {
  static readonly tableName = 'idempotency_record';
  /** Together these identify one repeated action: the table is unique on them. */
  static readonly uniqueOn: readonly string[] = ['tenant_id', 'caller_id', 'route', 'key'];

  id!: string;
  key!: string;
  route!: string;
  caller_id!: string;
  result_status!: number;
  result_body_ref!: string;
  created_at!: string;
  request_hash?: string | null;

  /** Makes a record from a row; refuses a row with a missing text field or a status that is not an HTTP status. */
  static from(row: IdempotencyRow): IdempotencyRecord {
    const bad =
      !text(row?.id) || !text(row.tenant_id) || !text(row.key) || !text(row.route) || !text(row.caller_id) ||
      !Number.isInteger(row.result_status) || row.result_status < 100 || row.result_status > 599 ||
      typeof row.result_body_ref !== 'string' || Number.isNaN(Date.parse(row.created_at));
    if (bad) throw new Error('Idempotency record: a field is missing or invalid');
    return Object.assign(new IdempotencyRecord(), row);
  }

  /** True when the record is older than `maxAgeSeconds` at the time `nowMs`. */
  isExpired(nowMs: number, maxAgeSeconds: number): boolean {
    return nowMs - Date.parse(this.created_at) > maxAgeSeconds * 1000;
  }
}
