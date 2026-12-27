/**
 * @file    database.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository of tip states sends every value as a binding, puts the tenant filter first in every query and saves a tip with one upsert on the unique key. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 */
import { describe, expect, it } from 'vitest';
import { TipStateRepository } from './contract.js';
import { DatabaseTipStateRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};
const stored = { id: 'ts1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', tip_index: 0, state: 'seen', updated_at: new Date('2026-12-28T10:00:00.000Z') };
const row = (over: Record<string, unknown> = {}) => ({ id: 'ts1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', tip_index: 0, state: 'seen', updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('DatabaseTipStateRepository', () => {
  it('is a TipStateRepository', () => {
    expect(new DatabaseTipStateRepository(runnerOf([]).runner)).toBeInstanceOf(TipStateRepository);
  });

  it('find filters by tenant first, binds customer, lesson and tip, and gives the date as text or nothing', async () => {
    const a = runnerOf([stored]);
    const got = await new DatabaseTipStateRepository(a.runner).find('t1', 'c1', "l1'; drop table tip_state;--", 2);
    expect(got?.updated_at).toBe('2026-12-28T10:00:00.000Z');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND lesson_id = \$3 AND tip_index = \$4$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', "l1'; drop table tip_state;--", 2]);
    expect(await new DatabaseTipStateRepository(runnerOf([]).runner).find('t1', 'c1', 'l1', 0)).toBeUndefined();
  });

  it('listByLesson filters by tenant first and orders by tip', async () => {
    const a = runnerOf([stored]);
    await new DatabaseTipStateRepository(a.runner).listByLesson('t1', 'c1', 'l1');
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND lesson_id = \$3 ORDER BY tip_index$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', 'l1']);
  });

  it('listByStage binds the lesson list as one array value and orders by lesson then tip; an empty list asks nothing', async () => {
    const a = runnerOf([stored]);
    await new DatabaseTipStateRepository(a.runner).listByStage('t1', 'c1', ['l1', 'l2']);
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND lesson_id = ANY\(\$3::uuid\[\]\) ORDER BY lesson_id, tip_index$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', ['l1', 'l2']]);
    const b = runnerOf([stored]);
    expect(await new DatabaseTipStateRepository(b.runner).listByStage('t1', 'c1', [])).toEqual([]);
    expect(b.calls).toHaveLength(0);
  });

  it('upsert is one insert that updates on the unique key, with seven bindings; a row for another tenant is refused', async () => {
    const a = runnerOf([stored]);
    await new DatabaseTipStateRepository(a.runner).upsert('t1', row());
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO tip_state \(id, tenant_id, customer_id, lesson_id, tip_index, state, updated_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7::timestamptz\) ON CONFLICT \(tenant_id, customer_id, lesson_id, tip_index\) DO UPDATE SET state = EXCLUDED.state, updated_at = EXCLUDED.updated_at RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(7);
    await expect(new DatabaseTipStateRepository(runnerOf([stored]).runner).upsert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const a = runnerOf([stored]);
    const repo = new DatabaseTipStateRepository(a.runner);
    await repo.find('t1', 'c1', 'l1', 0);
    await repo.listByLesson('t1', 'c1', 'l1');
    await repo.listByStage('t1', 'c1', ['l1']);
    for (const c of a.calls) { expect(c.sql).toContain('tenant_id = $1'); expect(c.sql).not.toMatch(/\$\{|' \+ /); }
  });
});
