/**
 * @file    database.int.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository of stage states sends every value as a binding, puts the tenant filter first in every query and saves a stage state with one upsert on the unique key. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { StageStateRepository } from './contract.js';
import { DatabaseStageStateRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseStageStateRepository(world.tenants));
const DONE = '2026-12-28T11:00:00.000Z';
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), stage_id: id(), state: 'open', done_at: null, updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().upsert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseStageStateRepository', () => {
  it('is a StageStateRepository', () => {
    expect(repo()).toBeInstanceOf(StageStateRepository);
  });

  it('find filters by tenant first, binds customer and stage, and gives dates as text or nothing', async () => {
    const { tenant, made } = await given({ state: 'done', done_at: DONE, updated_at: DONE });
    const got = await world.as(tenant, () => repo().find(tenant, made.customer_id, made.stage_id));
    expect([got?.done_at, got?.updated_at]).toEqual([DONE, DONE]);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and stage_id = \?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, made.stage_id]);
    await expect(world.as(tenant, () => repo().find(tenant, made.customer_id, "s1'; drop table stage_state;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(tenant, () => repo().find(tenant, made.customer_id, id()))).toBeUndefined();
  });

  it('listByCustomer filters by tenant first and keeps an empty finish time empty', async () => {
    const { tenant, made } = await given();
    const out = await world.as(tenant, () => repo().listByCustomer(tenant, made.customer_id));
    expect(out[0]?.done_at).toBeNull();
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? order by updated_at( asc)?, stage_id( asc)?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id]);
    expect(await world.as(id(), () => repo().listByCustomer(tenant, made.customer_id))).toEqual([]);
  });

  it('upsert is one insert that updates on the unique key, with seven bindings; a row for another tenant is refused', async () => {
    const { tenant, made } = await given();
    const out = await world.as(tenant, () => repo().upsert(tenant, { ...made, id: id(), state: 'done', done_at: DONE, updated_at: DONE }));
    expect([out.id, out.state, out.done_at]).toEqual([made.id, 'done', DONE]);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into stage_state .* on conflict \(tenant_id, customer_id, stage_id\) do update set state = excluded.state, done_at = excluded.done_at, updated_at = excluded.updated_at returning/);
    expect(world.seen[0]!.bindings).toHaveLength(7);
    await expect(world.as(tenant, () => repo().upsert(id(), made))).rejects.toThrow(/another tenant/);
    expect(await world.read(tenant, 'select count(*)::int as n from stage_state')).toEqual([{ n: 1 }]);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      await repo().find(tenant, made.customer_id, made.stage_id);
      await repo().listByCustomer(tenant, made.customer_id);
    });
    expect(world.seen).toHaveLength(2);
    for (const c of world.seen) { expect(c.sql).toMatch(/where tenant_id = \?/); expect(c.sql).not.toMatch(/\$\{|' \+ /); expect(c.sql).not.toContain(tenant); }
  });
});
