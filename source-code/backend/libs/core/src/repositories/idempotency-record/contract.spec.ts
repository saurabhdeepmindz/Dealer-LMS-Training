/**
 * @file    contract.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: what every IdempotencyRecordRepository must do (shown on the in-memory one): find by tenant, caller, route and
 * key; save only the first record for that identity; purge the old ones.
 */
import { describe, expect, it } from 'vitest';
import { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';
import { InMemoryIdempotencyRecordRepository } from './in-memory.fakes.js';

const make = (over: Record<string, unknown> = {}) =>
  IdempotencyRecord.from({ id: 'r-1', tenant_id: 't-1', key: 'k-1', route: 'POST /orders', caller_id: 'u-1', result_status: 201, result_body_ref: 'ref-1', created_at: '2026-12-27T10:00:00.000Z', ...over });

describe('IdempotencyRecordRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryIdempotencyRecordRepository()).toBeInstanceOf(IdempotencyRecordRepository);
  });

  it('finds nothing before a save, and the saved record after', async () => {
    const repo = new InMemoryIdempotencyRecordRepository();
    expect(await repo.find('t-1', 'u-1', 'POST /orders', 'k-1')).toBeUndefined();
    expect(await repo.save(make())).toBe(true);
    expect((await repo.find('t-1', 'u-1', 'POST /orders', 'k-1'))?.result_body_ref).toBe('ref-1');
  });

  it('saves only the FIRST record for the same tenant, caller, route and key (the second is refused: false)', async () => {
    const repo = new InMemoryIdempotencyRecordRepository();
    expect(await repo.save(make())).toBe(true);
    expect(await repo.save(make({ id: 'r-2', result_body_ref: 'ref-2' }))).toBe(false);
    expect((await repo.find('t-1', 'u-1', 'POST /orders', 'k-1'))?.result_body_ref).toBe('ref-1');
  });

  it('keeps tenants, callers and routes apart', async () => {
    const repo = new InMemoryIdempotencyRecordRepository();
    await repo.save(make());
    expect(await repo.find('t-2', 'u-1', 'POST /orders', 'k-1')).toBeUndefined();
    expect(await repo.find('t-1', 'u-2', 'POST /orders', 'k-1')).toBeUndefined();
    expect(await repo.find('t-1', 'u-1', 'POST /other', 'k-1')).toBeUndefined();
    expect(await repo.save(make({ id: 'r-3', route: 'POST /other' }))).toBe(true);
  });

  it('purges records older than the cutoff and reports how many', async () => {
    const repo = new InMemoryIdempotencyRecordRepository();
    await repo.save(make());
    await repo.save(make({ id: 'r-9', key: 'k-9', created_at: '2026-12-28T10:00:00.000Z' }));
    expect(await repo.purgeOlderThan(new Date('2026-12-28T00:00:00.000Z'))).toBe(1);
    expect(await repo.find('t-1', 'u-1', 'POST /orders', 'k-1')).toBeUndefined();
    expect(await repo.find('t-1', 'u-1', 'POST /orders', 'k-9')).toBeDefined();
  });
});
