/**
 * @file    database.int.ts
 * @module  Database
 * @story   US-PLT01-006
 * @subtask ST-PLT01-006-BE-04
 * @tc      TC-PLT01-006-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database outbox repository writes with the handle of the open transaction (so the entry and the action
 * commit or roll back together), claims with FOR UPDATE SKIP LOCKED, and sends values only as bindings. No database runs here.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { OutboxEntry } from '../../models/outbox-entry.model.js';
import { OutboxEntryRepository } from './contract.js';
import { DatabaseOutboxEntryRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseOutboxEntryRepository(world.tenants, world.jobs);
const PAYLOAD = { k: "x'; drop table y;--" };
const make = (tenant: string, over: Record<string, unknown> = {}) => OutboxEntry.from({ id: id(), tenant_id: tenant, effect: 'cache.clear', payload: PAYLOAD, status: 'new', attempts: 0, next_attempt_at: '2026-12-27T10:00:00.000Z', created_at: '2026-12-27T10:00:00.000Z', ...over } as never);
const add = (tenant: string, entry: OutboxEntry) => world.as(tenant, () => repo().add(entry));
const stored = (tenant: string) => world.read(tenant, 'select * from outbox_entry order by created_at');

describe('DatabaseOutboxEntryRepository', () => {
  it('implements the contract', () => {
    expect(repo()).toBeInstanceOf(OutboxEntryRepository);
  });

  it('add writes on the handle of the open transaction, not on the pool (same commit, same rollback)', async () => {
    const tenant = id();
    await expect(world.as(tenant, () => world.tx.run(async (trx) => {
      await repo().add(make(tenant), trx as never);
      throw new Error('synthetic failure');
    }))).rejects.toThrow();
    expect(await stored(tenant)).toHaveLength(0);
    const calls: { sql: string; bindings: readonly unknown[] }[] = [];
    await world.as(tenant, () => repo().add(make(tenant), { query: async (sql: string, bindings: readonly unknown[]) => { calls.push({ sql, bindings }); return { rows: [], rowCount: 1 }; } } as never));
    expect(calls).toHaveLength(1);
    expect(calls[0]!.sql.replace(/"/g, '')).toMatch(/insert into outbox_entry .*\$8/);
    expect(await stored(tenant)).toHaveLength(0);
    await world.as(tenant, () => world.tx.run((trx) => repo().add(make(tenant), trx as never)));
    expect(await stored(tenant)).toHaveLength(1);
  });

  it('add without a handle uses the pool; values are bindings, the payload goes as text, never in the SQL', async () => {
    const tenant = id();
    await add(tenant, make(tenant));
    expect(world.seen[0]!.sql).toMatch(/insert into outbox_entry/);
    expect(world.seen[0]!.sql).not.toContain('drop table');
    expect(world.seen[0]!.bindings).toContain(JSON.stringify(PAYLOAD));
    expect((await stored(tenant))[0]!.payload).toEqual(PAYLOAD);
  });

  it('claimBatch takes due new entries with FOR UPDATE SKIP LOCKED, counts the attempt and leases the entry', async () => {
    const [one, two] = [id(), id()];
    const due = make(one, { next_attempt_at: '2019-01-01T00:00:00.000Z', created_at: '2019-01-01T00:00:00.000Z' });
    const other = make(two, { next_attempt_at: '2019-01-01T00:00:00.000Z', created_at: '2019-01-02T00:00:00.000Z' });
    await add(one, due);
    await add(two, other);
    await add(one, make(one, { status: 'done', next_attempt_at: '2019-01-01T00:00:00.000Z' }));
    world.seen.length = 0;
    const got = await repo().claimBatch(10, new Date('2020-01-01T00:00:00.000Z'), 60);
    expect(world.seen[0]!.sql).toMatch(/for update skip locked/);
    expect(world.seen[0]!.sql).toMatch(/status = \? and next_attempt_at <= \?/);
    expect(world.seen[0]!.sql).toMatch(/attempts = attempts \+ 1/);
    expect(world.seen[0]!.bindings).toEqual(expect.arrayContaining(['2020-01-01T00:00:00.000Z', 10, '2020-01-01T00:01:00.000Z', 'new']));
    expect(got.map((e) => e.id).sort()).toEqual([due.id, other.id].sort());
    expect(got[0]!.next_attempt_at).toBe('2020-01-01T00:01:00.000Z');
    expect(got[0]!.attempts).toBe(1);
    expect(await repo().claimBatch(10, new Date('2020-01-01T00:00:00.000Z'), 60)).toEqual([]);
  });

  it('markDone and markFailed update by id', async () => {
    const tenant = id();
    const entry = make(tenant);
    const untouched = make(tenant, { created_at: '2026-12-27T11:00:00.000Z' });
    await add(tenant, entry);
    await add(tenant, untouched);
    world.seen.length = 0;
    await repo().markDone(entry.id);
    expect((await stored(tenant))[0]!.status).toBe('done');
    await repo().markFailed(entry.id, new Date('2026-12-27T10:05:00.000Z'));
    expect((await stored(tenant))[0]!.next_attempt_at.toISOString()).toBe('2026-12-27T10:05:00.000Z');
    await repo().markFailed(entry.id, null);
    expect((await stored(tenant)).map((r) => r.status)).toEqual(['failed', 'new']);
    expect(world.seen[0]!.sql).toMatch(/set status = \? where id = \?/);
    expect(world.seen[0]!.bindings).toEqual(['done', entry.id]);
    expect(world.seen[1]!.sql).toMatch(/set next_attempt_at = \? where id = \?/);
    expect(world.seen[1]!.bindings).toEqual(['2026-12-27T10:05:00.000Z', entry.id]);
    expect(world.seen[2]!.bindings).toEqual(['failed', entry.id]);
  });

  it('refuses a batch size that is not a whole number from 1 to 500 and a lease that is not positive', async () => {
    for (const n of [0, -1, 1.5, 501, Number.NaN]) await expect(repo().claimBatch(n, new Date(), 60)).rejects.toThrow('batch size');
    await expect(repo().claimBatch(5, new Date(), 0)).rejects.toThrow('lease');
    expect(world.seen).toHaveLength(0);
  });

  it('does not hide a database failure', async () => {
    const dead = world.dead();
    await expect(new DatabaseOutboxEntryRepository(dead.tenants, dead.jobs).markDone(id())).rejects.toThrow(/ECONNREFUSED/);
  });
});
