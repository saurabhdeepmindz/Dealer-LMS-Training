/**
 * @file    idempotency-record.model.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-05
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the stored first answer of a repeated action, tied to the tenant, the caller, the route and the key.
 */
import { describe, expect, it } from 'vitest';
import { BaseModel } from '@libs/database';
import { IdempotencyRecord } from './idempotency-record.model.js';

const row = { id: 'r-1', tenant_id: 't-1', key: 'k-1', route: 'POST /orders', caller_id: 'u-1', result_status: 201, result_body_ref: 'ref-1', created_at: '2026-12-27T10:00:00.000Z' };

describe('IdempotencyRecord', () => {
  it('is a tenant-owned model', () => {
    expect(IdempotencyRecord.prototype).toBeInstanceOf(BaseModel);
    expect(IdempotencyRecord.tableName).toBe('idempotency_record');
  });

  it('names the columns that must be unique together: tenant, caller, route, key', () => {
    expect(IdempotencyRecord.uniqueOn).toEqual(['tenant_id', 'caller_id', 'route', 'key']);
  });

  it('is made from a row and keeps every column', () => {
    const rec = IdempotencyRecord.from(row);
    expect(rec).toMatchObject(row);
  });

  it('refuses a row with a missing key, route, caller, tenant or an invalid status', () => {
    for (const bad of [{ key: '' }, { route: '' }, { caller_id: '' }, { tenant_id: '' }, { result_status: 99 }, { result_status: 'x' }]) {
      expect(() => IdempotencyRecord.from({ ...row, ...bad } as never)).toThrow();
    }
  });

  it('is expired when it is older than the time it is kept', () => {
    const rec = IdempotencyRecord.from(row);
    const created = Date.parse(row.created_at);
    expect(rec.isExpired(created + 3599_000, 3600)).toBe(false);
    expect(rec.isExpired(created + 3601_000, 3600)).toBe(true);
  });

  it('holds a reference to the stored body, never the body itself', () => {
    expect(Object.keys(IdempotencyRecord.from(row))).not.toContain('result_body');
  });
});
