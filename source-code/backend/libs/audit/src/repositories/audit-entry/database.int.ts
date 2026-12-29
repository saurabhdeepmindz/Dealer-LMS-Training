/**
 * @file    database.int.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository only inserts and reads, names the tenant in every statement, takes a per-tenant lock before reading the last entry, and sends values as bindings.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { AuditEntry } from '../../models/audit-entry.model.js';
import { AuditEntryRepository } from './contract.js';
import { DatabaseAuditEntryRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseAuditEntryRepository(world.tenants);
const hex = () => (id() + id()).replaceAll('-', '');
const ACTOR = "u-1'; drop table audit_entry;--";
const COLUMNS = ['id', 'tenant_id', 'unit_id', 'kind', 'actor_id', 'what', 'result', 'occurred_at', 'prev_hash', 'hash'];
const make = (tenant: string, over: Record<string, unknown> = {}) => AuditEntry.from({ id: id(), tenant_id: tenant, unit_id: null, kind: 'action', actor_id: ACTOR, what: 'did it', result: 'applied', occurred_at: '2026-12-27T10:00:00.000Z', prev_hash: hex(), hash: hex(), ...over } as never);
const append = (tenant: string, entry: AuditEntry) => world.as(tenant, () => repo().append(entry));

describe('DatabaseAuditEntryRepository', () => {
  it('is an AuditEntryRepository with no update or delete statement anywhere', async () => {
    const tenant = id();
    expect(repo()).toBeInstanceOf(AuditEntryRepository);
    await append(tenant, make(tenant));
    await world.as(tenant, async () => { await repo().range(tenant); await repo().last(tenant); });
    expect(world.seen.map((s) => s.sql).join('\n')).not.toMatch(/\b(update|delete|truncate|drop)\b\s+(from\s+)?audit_entry|update audit_entry|delete from/i);
  });

  it('append inserts with every value as a binding', async () => {
    const tenant = id();
    const unit = id();
    const e = make(tenant);
    await append(tenant, e);
    const sent = world.seen[0]!;
    expect(sent.sql).toMatch(/^insert into audit_entry \(/);
    for (const column of COLUMNS) expect(sent.sql).toContain(column);
    expect(sent.bindings).toHaveLength(10);
    expect(sent.bindings).toEqual(expect.arrayContaining([e.id, tenant, null, 'action', ACTOR, 'did it', 'applied', e.occurred_at, e.prev_hash, e.hash]));
    expect(sent.sql).not.toContain('drop table');
    await append(tenant, make(tenant, { unit_id: unit }));
    const rows = await world.read(tenant, 'select actor_id, unit_id from audit_entry order by unit_id nulls first');
    expect(rows).toEqual([{ actor_id: ACTOR, unit_id: null }, { actor_id: ACTOR, unit_id: unit }]);
  });

  it('last takes the per-tenant lock first, then reads the newest entry of the tenant', async () => {
    const tenant = id();
    await append(tenant, make(tenant, { occurred_at: '2026-12-27T09:00:00.000Z' }));
    const newest = make(tenant);
    await append(tenant, newest);
    world.seen.length = 0;
    const [found, locks] = await world.as(tenant, () => world.tx.run(async (trx: any) => [await repo().last(tenant), (await trx.raw("select count(*)::int as n from pg_locks where locktype = 'advisory' and pid = pg_backend_pid()")).rows[0].n] as const));
    expect(found?.id).toBe(newest.id);
    expect(found?.occurred_at).toBe(newest.occurred_at);
    expect(locks).toBe(1);
    expect(world.seen[0]!.sql).toBe('select pg_advisory_xact_lock(hashtext(?))');
    expect(world.seen[0]!.bindings).toEqual([`audit_entry:${tenant}`]);
    expect(world.seen[1]!.sql).toMatch(/where tenant_id = \? order by occurred_at desc, id desc limit \?$/);
    expect(world.seen[1]!.bindings).toEqual([tenant, 1]);
    expect(await world.as(id(), () => repo().last(tenant))).toBeUndefined();
  });

  it('lastHash is the hash of the newest entry, or 64 zeros when the tenant has none', async () => {
    const tenant = id();
    const e = make(tenant);
    await append(tenant, e);
    expect(await world.as(tenant, () => repo().lastHash(tenant))).toBe(e.hash);
    const none = id();
    expect(await world.as(none, () => repo().lastHash(none))).toBe('0'.repeat(64));
  });

  it('range selects in time order inside the tenant, with optional bounds and a limit (bindings only)', async () => {
    const tenant = id();
    for (const day of ['29', '26', '27']) await append(tenant, make(tenant, { occurred_at: `2026-12-${day}T10:00:00.000Z` }));
    world.seen.length = 0;
    const bounds = { from: '2026-12-27T00:00:00.000Z', to: '2026-12-28T00:00:00.000Z', limit: 10 };
    const out = await world.as(tenant, () => repo().range(tenant, bounds));
    expect(out).toHaveLength(1);
    expect(world.seen[0]!.sql).toMatch(/where tenant_id = \? and occurred_at >= \? and occurred_at <= \? order by occurred_at( asc)?, id( asc)? limit \?$/);
    expect(world.seen[0]!.bindings).toEqual([tenant, bounds.from, bounds.to, 10]);
    const all = await world.as(tenant, () => repo().range(tenant));
    expect(all.map((e) => e.occurred_at.slice(8, 10))).toEqual(['26', '27', '29']);
    expect(world.seen[1]!.sql).toMatch(/where tenant_id = \? order by occurred_at( asc)?, id( asc)?$/);
    expect(await world.as(id(), () => repo().range(tenant))).toEqual([]);
  });

  it('lets a database refusal reach the caller', async () => {
    const tenant = id();
    const e = make(tenant);
    await append(tenant, e);
    await expect(append(tenant, e)).rejects.toThrow(/duplicate key/);
    const dead = new DatabaseAuditEntryRepository(world.dead().tenants);
    await expect(world.as(tenant, () => dead.append(make(tenant)))).rejects.toThrow(/ECONNREFUSED/);
  });
});
