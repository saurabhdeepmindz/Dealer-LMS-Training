/**
 * @file    contract.spec.ts
 * @module  Learning
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-04
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the tip state repository contract, run against the in-memory stand-in with two tenants: reads one tip of a customer, lists the tips of a lesson or of the lessons of a stage, saves a tip as one row per tenant, customer, lesson and tip (the id is kept), and never shows or changes a row of another tenant or customer.
 */
import { describe, expect, it } from 'vitest';
import { TipStateRepository } from './contract.js';
import { InMemoryTipStateRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'ts1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', tip_index: 0, state: 'seen', updated_at: '2026-12-28T10:00:00.000Z', ...over }) as never;

describe('TipStateRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryTipStateRepository()).toBeInstanceOf(TipStateRepository);
  });

  it('upsert saves one row per tenant, customer, lesson and tip: a second save changes the same row and keeps its id', async () => {
    const repo = new InMemoryTipStateRepository();
    const first = await repo.upsert('t1', row({ state: 'skipped' }));
    const again = await repo.upsert('t1', row({ id: 'ts9', state: 'seen', updated_at: '2026-12-28T11:00:00.000Z' }));
    expect(again.id).toBe(first.id);
    expect([again.state, again.updated_at]).toEqual(['seen', '2026-12-28T11:00:00.000Z']);
    expect((await repo.listByLesson('t1', 'c1', 'l1')).length).toBe(1);
  });

  it('find gives the row of one tip or nothing', async () => {
    const repo = new InMemoryTipStateRepository();
    await repo.upsert('t1', row());
    expect((await repo.find('t1', 'c1', 'l1', 0))?.id).toBe('ts1');
    expect(await repo.find('t1', 'c1', 'l1', 1)).toBeUndefined();
    expect(await repo.find('t1', 'c2', 'l1', 0)).toBeUndefined();
  });

  it('listByLesson gives the tips of one lesson of one customer in tip order', async () => {
    const repo = new InMemoryTipStateRepository();
    await repo.upsert('t1', row({ id: 'a', tip_index: 2 }));
    await repo.upsert('t1', row({ id: 'b', tip_index: 0 }));
    await repo.upsert('t1', row({ id: 'c', lesson_id: 'l2' }));
    await repo.upsert('t1', row({ id: 'd', customer_id: 'c2' }));
    expect((await repo.listByLesson('t1', 'c1', 'l1')).map((r) => r.tip_index)).toEqual([0, 2]);
    expect(await repo.listByLesson('t1', 'c1', 'nothing')).toEqual([]);
  });

  it('listByStage gives the tips of the lessons named, lesson then tip order, and nothing for other lessons', async () => {
    const repo = new InMemoryTipStateRepository();
    await repo.upsert('t1', row({ id: 'a', lesson_id: 'l2', tip_index: 1 }));
    await repo.upsert('t1', row({ id: 'b', lesson_id: 'l1', tip_index: 3 }));
    await repo.upsert('t1', row({ id: 'c', lesson_id: 'l9', tip_index: 0 }));
    expect((await repo.listByStage('t1', 'c1', ['l1', 'l2'])).map((r) => `${r.lesson_id}:${r.tip_index}`)).toEqual(['l1:3', 'l2:1']);
    expect(await repo.listByStage('t1', 'c1', [])).toEqual([]);
  });

  it('never shows or changes a row of another tenant', async () => {
    const repo = new InMemoryTipStateRepository();
    await repo.upsert('t1', row());
    await repo.upsert('t2', row({ id: 'q1', tenant_id: 't2', state: 'skipped' }));
    expect((await repo.listByLesson('t1', 'c1', 'l1')).map((r) => r.state)).toEqual(['seen']);
    expect((await repo.find('t2', 'c1', 'l1', 0))?.state).toBe('skipped');
    expect(await repo.listByStage('t3', 'c1', ['l1'])).toEqual([]);
    await expect(repo.upsert('t2', row())).rejects.toThrow(/another tenant/);
    expect((await repo.find('t1', 'c1', 'l1', 0))?.state).toBe('seen');
  });

  it('gives copies: changing an answer does not change the stored row', async () => {
    const repo = new InMemoryTipStateRepository();
    await repo.upsert('t1', row());
    const got = await repo.find('t1', 'c1', 'l1', 0);
    (got as { state: string }).state = 'skipped';
    expect((await repo.find('t1', 'c1', 'l1', 0))?.state).toBe('seen');
  });
});
