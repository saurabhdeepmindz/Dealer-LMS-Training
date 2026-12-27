/**
 * @file    database.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first in every query, saves a step with one upsert on the unique key
 * and removes old rows in batches. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 */
import { describe, expect, it } from 'vitest';
import { ProgressRepository } from './contract.js';
import { DatabaseProgressRepository } from './database.js';

const runnerOf = (rows: unknown[], rowCount: number | null = rows.length) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount } as never; } } };
};
const stored = { id: 'p1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', state: 'seen', tip_index: 1, saved_at: new Date('2026-12-27T10:00:00.000Z') };
const row = (over: Record<string, unknown> = {}) => ({ id: 'p1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', state: 'seen', tip_index: 1, saved_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('DatabaseProgressRepository', () => {
  it('is a ProgressRepository', () => {
    expect(new DatabaseProgressRepository(runnerOf([]).runner)).toBeInstanceOf(ProgressRepository);
  });

  it('listByCustomer filters by tenant first, binds the customer and gives rows with the date as text', async () => {
    const a = runnerOf([stored]);
    const out = await new DatabaseProgressRepository(a.runner).listByCustomer('t1', "c1'; drop table progress;--");
    expect(out[0]?.saved_at).toBe('2026-12-27T10:00:00.000Z');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 ORDER BY saved_at, lesson_id$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', "c1'; drop table progress;--"]);
  });

  it('findForUpdate takes the row lock on one lesson and gives a row or nothing', async () => {
    const a = runnerOf([stored]);
    expect((await new DatabaseProgressRepository(a.runner).findForUpdate('t1', 'c1', 'l1'))?.id).toBe('p1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND lesson_id = \$3 FOR UPDATE$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', 'l1']);
    expect(await new DatabaseProgressRepository(runnerOf([]).runner).findForUpdate('t1', 'c1', 'l1')).toBeUndefined();
  });

  it('upsertStep is one insert that updates on the unique key, with seven bindings; a row for another tenant is refused', async () => {
    const a = runnerOf([stored]);
    await new DatabaseProgressRepository(a.runner).upsertStep('t1', row());
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO progress \(id, tenant_id, customer_id, lesson_id, state, tip_index, saved_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7::timestamptz\) ON CONFLICT \(tenant_id, customer_id, lesson_id\) DO UPDATE SET state = EXCLUDED.state, tip_index = EXCLUDED.tip_index, saved_at = EXCLUDED.saved_at RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(7);
    await expect(new DatabaseProgressRepository(runnerOf([stored]).runner).upsertStep('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('deleteOlderThan removes one batch inside the tenant and gives how many rows went', async () => {
    const a = runnerOf([], 3);
    expect(await new DatabaseProgressRepository(a.runner).deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 500)).toBe(3);
    expect(a.calls[0]!.sql).toBe('DELETE FROM progress WHERE tenant_id = $1 AND id IN (SELECT id FROM progress WHERE tenant_id = $1 AND saved_at < $2::timestamptz ORDER BY saved_at LIMIT $3)');
    expect(a.calls[0]!.bindings).toEqual(['t1', '2026-12-10T00:00:00.000Z', 500]);
    expect(await new DatabaseProgressRepository(runnerOf([], null).runner).deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 5)).toBe(0);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseProgressRepository(a.runner);
    await repo.listByCustomer('t1', 'c1');
    await repo.findForUpdate('t1', 'c1', 'l1');
    await repo.deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 5);
    for (const c of a.calls) { expect(c.sql).toContain('tenant_id = $1'); expect(c.sql).not.toMatch(/\$\{|' \+ /); }
  });
});
