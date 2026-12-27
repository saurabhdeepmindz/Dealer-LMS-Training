/**
 * @file    database.spec.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends parametrised SQL (values only as bindings), saves with ON CONFLICT DO NOTHING
 * so a second identical request is refused by the database itself, and maps rows back to records. No database runs here;
 * a recording fake of the SQL door is used.
 */
import { describe, expect, it } from 'vitest';
import { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';
import { DatabaseIdempotencyRecordRepository } from './database.js';

const runnerOf = (result: { rows: unknown[]; rowCount: number | null }) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return result as never; } } };
};
const record = IdempotencyRecord.from({ id: 'r-1', tenant_id: 't-1', key: "k'; drop table x;--", route: 'POST /orders', caller_id: 'u-1', result_status: 201, result_body_ref: 'ref-1', created_at: '2026-12-27T10:00:00.000Z' });

describe('DatabaseIdempotencyRecordRepository', () => {
  it('implements the contract', () => {
    expect(new DatabaseIdempotencyRecordRepository(runnerOf({ rows: [], rowCount: 0 }).runner)).toBeInstanceOf(IdempotencyRecordRepository);
  });

  it('find selects by tenant, caller, route and key as bindings and maps the row (a Date becomes text)', async () => {
    const { calls, runner } = runnerOf({ rows: [{ id: 'r-1', tenant_id: 't-1', key: 'k', route: 'R', caller_id: 'u-1', result_status: 200, result_body_ref: 'x', created_at: new Date('2026-12-27T10:00:00.000Z') }], rowCount: 1 });
    const found = await new DatabaseIdempotencyRecordRepository(runner).find('t-1', 'u-1', 'R', 'k');
    expect(calls[0].sql).toMatch(/FROM idempotency_record WHERE tenant_id = \$1 AND caller_id = \$2 AND route = \$3 AND "key" = \$4/);
    expect(calls[0].bindings).toEqual(['t-1', 'u-1', 'R', 'k']);
    expect(found?.created_at).toBe('2026-12-27T10:00:00.000Z');
  });

  it('find gives undefined when there is no row', async () => {
    expect(await new DatabaseIdempotencyRecordRepository(runnerOf({ rows: [], rowCount: 0 }).runner).find('t', 'u', 'R', 'k')).toBeUndefined();
  });

  it('save inserts with ON CONFLICT DO NOTHING; one row written is true, none is false', async () => {
    const ok = runnerOf({ rows: [], rowCount: 1 });
    expect(await new DatabaseIdempotencyRecordRepository(ok.runner).save(record)).toBe(true);
    expect(ok.calls[0].sql).toMatch(/INSERT INTO idempotency_record/);
    expect(ok.calls[0].sql).toMatch(/ON CONFLICT \(tenant_id, caller_id, route, "key"\) DO NOTHING/);
    expect(await new DatabaseIdempotencyRecordRepository(runnerOf({ rows: [], rowCount: 0 }).runner).save(record)).toBe(false);
  });

  it('never puts a value in the SQL text (a hostile key stays a binding)', async () => {
    const { calls, runner } = runnerOf({ rows: [], rowCount: 1 });
    await new DatabaseIdempotencyRecordRepository(runner).save(record);
    expect(calls[0].sql).not.toContain('drop table');
    expect(calls[0].bindings).toContain("k'; drop table x;--");
  });

  it('purgeOlderThan deletes by the cutoff and returns the number removed', async () => {
    const { calls, runner } = runnerOf({ rows: [], rowCount: 4 });
    expect(await new DatabaseIdempotencyRecordRepository(runner).purgeOlderThan(new Date('2026-12-26T00:00:00.000Z'))).toBe(4);
    expect(calls[0].sql).toMatch(/DELETE FROM idempotency_record WHERE created_at < \$1/);
    expect(calls[0].bindings).toEqual(['2026-12-26T00:00:00.000Z']);
  });

  it('does not hide a database failure', async () => {
    const repo = new DatabaseIdempotencyRecordRepository({ query: async () => { throw new Error('db down'); } });
    await expect(repo.find('t', 'u', 'R', 'k')).rejects.toThrow('db down');
  });
});
