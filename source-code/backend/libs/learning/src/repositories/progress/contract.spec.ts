/**
 * @file    contract.spec.ts
 * @module  Learning
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-05
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the progress repository contract, run against the in-memory stand-in with two tenants: lists a customer's rows, locks and reads one lesson row, saves a
 * step as one row per tenant, customer and lesson, removes rows older than a cutoff in a batch, and never shows or changes a row of another tenant or customer.
 */
import { describe, expect, it } from 'vitest';
import { ProgressRepository } from './contract.js';
import { InMemoryProgressRepository } from './in-memory.fakes.js';

const row = (over: Record<string, unknown> = {}) => ({ id: 'p1', tenant_id: 't1', customer_id: 'c1', lesson_id: 'l1', state: 'seen', tip_index: 1, saved_at: '2026-12-27T10:00:00.000Z', ...over }) as never;

describe('ProgressRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryProgressRepository()).toBeInstanceOf(ProgressRepository);
  });

  it('upsertStep saves one row per tenant, customer and lesson: a second save changes the same row and keeps its id', async () => {
    const repo = new InMemoryProgressRepository();
    const first = await repo.upsertStep('t1', row());
    const again = await repo.upsertStep('t1', row({ id: 'p9', state: 'done', tip_index: 4, saved_at: '2026-12-27T11:00:00.000Z' }));
    expect(again.id).toBe(first.id);
    expect([again.state, again.tip_index, again.saved_at]).toEqual(['done', 4, '2026-12-27T11:00:00.000Z']);
    expect((await repo.listByCustomer('t1', 'c1')).length).toBe(1);
  });

  it('listByCustomer gives the rows of one customer in one tenant, oldest lesson save first', async () => {
    const repo = new InMemoryProgressRepository();
    await repo.upsertStep('t1', row({ id: 'p1', lesson_id: 'l1', saved_at: '2026-12-27T10:00:00.000Z' }));
    await repo.upsertStep('t1', row({ id: 'p2', lesson_id: 'l2', saved_at: '2026-12-27T09:00:00.000Z' }));
    await repo.upsertStep('t1', row({ id: 'p3', customer_id: 'c2' }));
    expect((await repo.listByCustomer('t1', 'c1')).map((r) => r.lesson_id)).toEqual(['l2', 'l1']);
    expect(await repo.listByCustomer('t1', 'nobody')).toEqual([]);
  });

  it('findForUpdate gives the row of one lesson or nothing', async () => {
    const repo = new InMemoryProgressRepository();
    await repo.upsertStep('t1', row());
    expect((await repo.findForUpdate('t1', 'c1', 'l1'))?.id).toBe('p1');
    expect(await repo.findForUpdate('t1', 'c1', 'l2')).toBeUndefined();
    expect(await repo.findForUpdate('t1', 'c2', 'l1')).toBeUndefined();
  });

  it('never shows or changes a row of another tenant', async () => {
    const repo = new InMemoryProgressRepository();
    await repo.upsertStep('t1', row());
    await repo.upsertStep('t2', row({ id: 'q1', tenant_id: 't2', state: 'done' }));
    expect((await repo.listByCustomer('t1', 'c1')).map((r) => r.state)).toEqual(['seen']);
    expect((await repo.findForUpdate('t2', 'c1', 'l1'))?.state).toBe('done');
    expect(await repo.listByCustomer('t3', 'c1')).toEqual([]);
    await expect(repo.upsertStep('t2', row())).rejects.toThrow(/another tenant/);
    expect(await repo.deleteOlderThan('t3', '2027-01-01T00:00:00.000Z', 10)).toBe(0);
    expect((await repo.listByCustomer('t1', 'c1')).length).toBe(1);
  });

  it('deleteOlderThan removes the oldest rows before the cutoff, at most a batch at a time, inside the tenant only', async () => {
    const repo = new InMemoryProgressRepository();
    for (const [i, day] of ['01', '02', '03', '20'].entries()) await repo.upsertStep('t1', row({ id: `p${i}`, lesson_id: `l${i}`, saved_at: `2026-12-${day}T10:00:00.000Z` }));
    await repo.upsertStep('t2', row({ id: 'q1', tenant_id: 't2', saved_at: '2026-12-01T10:00:00.000Z' }));
    expect(await repo.deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 2)).toBe(2);
    expect(await repo.deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 2)).toBe(1);
    expect(await repo.deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 2)).toBe(0);
    expect((await repo.listByCustomer('t1', 'c1')).map((r) => r.id)).toEqual(['p3']);
    expect((await repo.listByCustomer('t2', 'c1')).length).toBe(1);
  });

  it('refuses a bad batch size and a bad cutoff', async () => {
    const repo = new InMemoryProgressRepository();
    await expect(repo.deleteOlderThan('t1', '2026-12-10T00:00:00.000Z', 0)).rejects.toThrow(/batch/);
    await expect(repo.deleteOlderThan('t1', 'x', 10)).rejects.toThrow(/cutoff/);
  });
});
