/**
 * @file    contract.spec.ts
 * @module  Learning
 * @story   US-CUS03-002
 * @subtask ST-CUS03-002-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the stage state repository contract, run against the in-memory stand-in with two tenants: reads one stage of a customer, lists a customer's stages, saves a stage state as one row per tenant, customer and stage (the id is kept), and never shows or changes a row of another tenant or customer.
 */
import { describe, expect, it } from 'vitest';
import { StageStateRepository } from './contract.js';
import { InMemoryStageStateRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'ss1', tenant_id: 't1', customer_id: 'c1', stage_id: 's1', state: 'open', done_at: null, updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('StageStateRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryStageStateRepository()).toBeInstanceOf(StageStateRepository);
  });

  it('upsert saves one row per tenant, customer and stage: a second save changes the same row and keeps its id', async () => {
    const repo = new InMemoryStageStateRepository();
    const first = await repo.upsert('t1', row());
    const again = await repo.upsert('t1', row({ id: 'ss9', state: 'done', done_at: '2026-12-28T11:00:00.000Z', updated_at: '2026-12-28T11:00:00.000Z' }));
    expect(again.id).toBe(first.id);
    expect([again.state, again.done_at]).toEqual(['done', '2026-12-28T11:00:00.000Z']);
    expect((await repo.listByCustomer('t1', 'c1')).length).toBe(1);
  });

  it('find gives the row of one stage of one customer or nothing', async () => {
    const repo = new InMemoryStageStateRepository();
    await repo.upsert('t1', row());
    expect((await repo.find('t1', 'c1', 's1'))?.id).toBe('ss1');
    expect(await repo.find('t1', 'c1', 's2')).toBeUndefined();
    expect(await repo.find('t1', 'c2', 's1')).toBeUndefined();
  });

  it('listByCustomer gives the rows of one customer in one tenant, oldest save first, and nothing for a customer with none', async () => {
    const repo = new InMemoryStageStateRepository();
    await repo.upsert('t1', row({ id: 'a', stage_id: 's1', updated_at: '2026-12-28T10:00:00.000Z' }));
    await repo.upsert('t1', row({ id: 'b', stage_id: 's2', state: 'locked', updated_at: '2026-12-28T09:00:00.000Z' }));
    await repo.upsert('t1', row({ id: 'c', customer_id: 'c2' }));
    expect((await repo.listByCustomer('t1', 'c1')).map((r) => r.stage_id)).toEqual(['s2', 's1']);
    expect(await repo.listByCustomer('t1', 'nobody')).toEqual([]);
  });

  it('never shows or changes a row of another tenant', async () => {
    const repo = new InMemoryStageStateRepository();
    await repo.upsert('t1', row());
    await repo.upsert('t2', row({ id: 'q1', tenant_id: 't2', state: 'locked' }));
    expect((await repo.listByCustomer('t1', 'c1')).map((r) => r.state)).toEqual(['open']);
    expect((await repo.find('t2', 'c1', 's1'))?.state).toBe('locked');
    expect(await repo.listByCustomer('t3', 'c1')).toEqual([]);
    await expect(repo.upsert('t2', row())).rejects.toThrow(/another tenant/);
    expect((await repo.find('t1', 'c1', 's1'))?.state).toBe('open');
  });

  it('gives copies: changing an answer does not change the stored row', async () => {
    const repo = new InMemoryStageStateRepository();
    await repo.upsert('t1', row());
    const got = await repo.find('t1', 'c1', 's1');
    (got as { state: string }).state = 'done';
    expect((await repo.find('t1', 'c1', 's1'))?.state).toBe('open');
  });
});
