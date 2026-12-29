/**
 * @file    database.int.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the database repository of tip states sends every value as a binding, puts the tenant filter first in every query and saves a tip with one upsert on the unique key. Tested as SQL text with a recording runner (no database here; the run on a real test database is not done).
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { withParents } from '../../../../../tests/integration/parents.world.js';
import { TipStateRepository } from './contract.js';
import { DatabaseTipStateRepository } from './database.js';

const world = useRepoWorld();
const repo = () => withParents(world, new DatabaseTipStateRepository(world.tenants));
const AT = '2026-12-28T10:00:00.000Z';
const row = (tenant: string, over: Record<string, unknown> = {}) => ({ id: id(), tenant_id: tenant, customer_id: id(), lesson_id: id(), tip_index: 0, state: 'seen', updated_at: AT, ...over }) as never as any;
const given = async (over: Record<string, unknown> = {}) => {
  const tenant = id();
  const made = row(tenant, over);
  await world.as(tenant, () => repo().upsert(tenant, made));
  world.seen.length = 0;
  return { tenant, made };
};

describe('DatabaseTipStateRepository', () => {
  it('is a TipStateRepository', () => {
    expect(repo()).toBeInstanceOf(TipStateRepository);
  });

  it('find filters by tenant first, binds customer, lesson and tip, and gives the date as text or nothing', async () => {
    const { tenant, made } = await given({ tip_index: 2 });
    const got = await world.as(tenant, () => repo().find(tenant, made.customer_id, made.lesson_id, 2));
    expect(got?.updated_at).toBe(AT);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and lesson_id = \? and tip_index = \?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, made.lesson_id, 2]);
    await expect(world.as(tenant, () => repo().find(tenant, made.customer_id, "l1'; drop table tip_state;--", 2))).rejects.toThrow(/invalid input syntax/);
    expect(world.seen[1]!.sql).not.toContain('drop table');
    expect(await world.as(tenant, () => repo().find(tenant, made.customer_id, made.lesson_id, 0))).toBeUndefined();
  });

  it('listByLesson filters by tenant first and orders by tip', async () => {
    const { tenant, made } = await given({ tip_index: 1 });
    await world.as(tenant, () => repo().upsert(tenant, row(tenant, { customer_id: made.customer_id, lesson_id: made.lesson_id })));
    world.seen.length = 0;
    const out = await world.as(tenant, () => repo().listByLesson(tenant, made.customer_id, made.lesson_id));
    expect(out.map((t) => t.tip_index)).toEqual([0, 1]);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and lesson_id = \? order by tip_index( asc)?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, made.lesson_id]);
  });

  it('listByStage binds the lesson list as one array value and orders by lesson then tip; an empty list asks nothing', async () => {
    const { tenant, made } = await given();
    const second = row(tenant, { customer_id: made.customer_id });
    await world.as(tenant, () => repo().upsert(tenant, second));
    world.seen.length = 0;
    const lessons = [made.lesson_id, second.lesson_id];
    const out = await world.as(tenant, () => repo().listByStage(tenant, made.customer_id, lessons));
    expect(out.map((t) => t.lesson_id)).toEqual([...lessons].sort());
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and customer_id = \? and lesson_id = any\(\?::uuid\[\]\) order by lesson_id( asc)?, tip_index( asc)?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, made.customer_id, lessons]);
    world.seen.length = 0;
    expect(await world.as(tenant, () => repo().listByStage(tenant, made.customer_id, []))).toEqual([]);
    expect(world.seen).toHaveLength(0);
  });

  it('upsert is one insert that updates on the unique key, with seven bindings; a row for another tenant is refused', async () => {
    const { tenant, made } = await given();
    const out = await world.as(tenant, () => repo().upsert(tenant, { ...made, id: id(), state: 'skipped' }));
    expect([out.id, out.state]).toEqual([made.id, 'skipped']);
    expect(world.seen).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/^insert into tip_state .* on conflict \(tenant_id, customer_id, lesson_id, tip_index\) do update set state = excluded.state, updated_at = excluded.updated_at returning/);
    expect(world.seen[0]!.bindings).toHaveLength(7);
    await expect(world.as(tenant, () => repo().upsert(id(), made))).rejects.toThrow(/another tenant/);
    expect(await world.read(tenant, 'select count(*)::int as n from tip_state')).toEqual([{ n: 1 }]);
  });

  it('every query starts its filter with the tenant and no query text is built from input', async () => {
    const { tenant, made } = await given();
    await world.as(tenant, async () => {
      await repo().find(tenant, made.customer_id, made.lesson_id, 0);
      await repo().listByLesson(tenant, made.customer_id, made.lesson_id);
      await repo().listByStage(tenant, made.customer_id, [made.lesson_id]);
    });
    expect(world.seen).toHaveLength(3);
    for (const c of world.seen) { expect(c.sql).toMatch(/where tenant_id = \?/); expect(c.sql).not.toMatch(/\$\{|' \+ /); expect(c.sql).not.toContain(tenant); }
  });
});
