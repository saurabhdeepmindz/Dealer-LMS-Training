/**
 * @file    database.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository of stage states sends every value as a binding, puts the tenant filter first in every query and saves a stage state with one upsert on the unique key. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 */
import { describe, expect, it } from 'vitest';
import { StageStateRepository } from './contract.js';
import { DatabaseStageStateRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};
const stored = { id: 'ss1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'done', done_at: new Date('2026-12-28T11:00:00.000Z'), updated_at: new Date('2026-12-28T11:00:00.000Z') };
const open = { ...stored, state: 'open', done_at: null };
const row = (over: Record<string, unknown> = {}) => ({ id: 'ss1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'open', done_at: null, updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('DatabaseStageStateRepository', () => {
  it('is a StageStateRepository', () => {
    expect(new DatabaseStageStateRepository(runnerOf([]).runner)).toBeInstanceOf(StageStateRepository);
  });

  it('find filters by tenant first, binds customer and stage, and gives dates as text or nothing', async () => {
    const a = runnerOf([stored]);
    const got = await new DatabaseStageStateRepository(a.runner).find('t1', 'c1', "s1'; drop table stage_state;--");
    expect([got?.done_at, got?.updated_at]).toEqual(['2026-12-28T11:00:00.000Z', '2026-12-28T11:00:00.000Z']);
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 AND stage_id = \$3$/);
    expect(a.calls[0]!.sql).not.toContain('drop table');
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1', "s1'; drop table stage_state;--"]);
    expect(await new DatabaseStageStateRepository(runnerOf([]).runner).find('t1', 'c1', 's1')).toBeUndefined();
  });

  it('listByCustomer filters by tenant first and keeps an empty finish time empty', async () => {
    const a = runnerOf([open]);
    const out = await new DatabaseStageStateRepository(a.runner).listByCustomer('t1', 'c1');
    expect(out[0]?.done_at).toBeNull();
    expect(a.calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND customer_id = \$2 ORDER BY updated_at, stage_id$/);
    expect(a.calls[0]!.bindings).toEqual(['t1', 'c1']);
  });

  it('upsert is one insert that updates on the unique key, with seven bindings; a row for another tenant is refused', async () => {
    const a = runnerOf([stored]);
    await new DatabaseStageStateRepository(a.runner).upsert('t1', row({ state: 'done', done_at: '2026-12-28T11:00:00.000Z' }));
    expect(a.calls[0]!.sql).toMatch(/^INSERT INTO stage_state \(id, tenant_id, customer_id, stage_id, state, done_at, updated_at\) VALUES \(\$1, \$2, \$3, \$4, \$5, \$6::timestamptz, \$7::timestamptz\) ON CONFLICT \(tenant_id, customer_id, stage_id\) DO UPDATE SET state = EXCLUDED.state, done_at = EXCLUDED.done_at, updated_at = EXCLUDED.updated_at RETURNING/);
    expect(a.calls[0]!.bindings).toHaveLength(7);
    await expect(new DatabaseStageStateRepository(runnerOf([stored]).runner).upsert('t2', row())).rejects.toThrow(/another tenant/);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const a = runnerOf([open]);
    const repo = new DatabaseStageStateRepository(a.runner);
    await repo.find('t1', 'c1', 's1');
    await repo.listByCustomer('t1', 'c1');
    for (const c of a.calls) { expect(c.sql).toContain('tenant_id = $1'); expect(c.sql).not.toMatch(/\$\{|' \+ /); }
  });
});
