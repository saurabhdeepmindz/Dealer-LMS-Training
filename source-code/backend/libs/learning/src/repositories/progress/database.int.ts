/**
 * @file    database.int.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends every value as a binding, puts the tenant filter first in every query, saves a step with one upsert on the unique key
 * and removes old rows in batches. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { ProgressRepository } from './contract.js';
import { DatabaseProgressRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseProgressRepository(world.tenants));
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), lesson_id: id(), state: 'seen', tip_index: 1, saved_at: '2026-12-27T10:00:00.000Z', ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().upsertStep(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseProgressRepository', () => {
  it('is a ProgressRepository', () => {
    expect(repo()).toBeInstanceOf(ProgressRepository);
  });

  it('listByCustomer filters by tenant first, binds the customer and gives rows with the date as text', async () => {
    const { tenant, made } = await given();
    const out = await world.as(tenant, () => repo().listByCustomer(tenant, made.customer_id));
    expect(out[0]?.saved_at).toBe('2026-12-27T10:00:00.000Z');
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? order by saved_at( asc)?, lesson_id( asc)?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id]);
    await expect(world.as(tenant, () => repo().listByCustomer(tenant, "c1'; drop table progress;--"))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(id(), () => repo().listByCustomer(tenant, made.customer_id))).toEqual([]);
  });

  it('findForUpdate takes the row lock on one lesson and gives a row or nothing', async () => {
    const { tenant, made } = await given();
    expect((await world.as(tenant, () => repo().findForUpdate(tenant, made.customer_id, made.lesson_id)))?.id).toBe(made.id);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and lesson_id = \? for update$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, made.lesson_id]);
    expect(await world.as(tenant, () => repo().findForUpdate(tenant, made.customer_id, id()))).toBeUndefined();
  });

  it('upsertStep is one insert that updates on the unique key, with eight bindings; a row for another tenant is refused', async () => {
    const { tenant, made } = await given();
    const out = await world.as(tenant, () => repo().upsertStep(tenant, { ...made, id: id(), state: 'done', tip_index: 3, saved_at: '2026-12-27T11:00:00.000Z' }));
    expect([out.id, out.state, out.tip_index, out.saved_at]).toEqual([made.id, 'done', 3, '2026-12-27T11:00:00.000Z']);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into progress .* on conflict \(tenant_id, customer_id, lesson_id\) do update set state = excluded.state,tip_index = excluded.tip_index,saved_at = excluded.saved_at,completed_at = coalesce\(progress.completed_at, excluded.completed_at\) returning/);
    expect(world.seen[0]!.bindings).toHaveLength(8);
    await expect(world.as(tenant, () => repo().upsertStep(id(), made))).rejects.toThrow(/another tenant/);
    expect(await world.read(tenant, 'select count(*)::int as n from progress')).toEqual([{ n: 1 }]);
  });

  it('deleteOlderThan removes one batch inside the tenant and gives how many rows went', async () => {
    const tenant = id();
    await world.as(tenant, async () => {
      for (const day of ['01', '02', '03', '04', '20']) await repo().upsertStep(tenant, row(tenant, { saved_at: `2026-12-${day}T00:00:00.000Z` }));
    });
    world.seen.length = 0;
    const cutoff = '2026-12-10T00:00:00.000Z';
    expect(await world.as(tenant, () => repo().deleteOlderThan(tenant, cutoff, 3))).toBe(3);
    expect(world.seen[0]!.sql).toMatch(/^delete from progress where tenant_id = \? and id in \(select id from progress where tenant_id = \? and saved_at < \? order by saved_at( asc)? limit \?\)$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, tenant, cutoff, 3]);
    expect(await world.as(tenant, () => repo().deleteOlderThan(tenant, cutoff, 500))).toBe(1);
    expect(await world.as(tenant, () => repo().deleteOlderThan(tenant, cutoff, 5))).toBe(0);
    expect(await world.read(tenant, 'select count(*)::int as n from progress')).toEqual([{ n: 1 }]);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      await repo().listByCustomer(tenant, made.customer_id);
      await repo().findForUpdate(tenant, made.customer_id, made.lesson_id);
      await repo().deleteOlderThan(tenant, '2026-12-10T00:00:00.000Z', 5);
    });
    expect(world.seen).toHaveLength(3);
    for (const c of world.seen) { expect(c.sql).toMatch(/where tenant_id = \?/); expect(c.sql).not.toMatch(/\$\{|' \+ /); expect(c.sql).not.toContain(tenant); }
  });
});
