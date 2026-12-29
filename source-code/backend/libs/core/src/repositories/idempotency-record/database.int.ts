/**
 * @file    database.int.ts
 * @module  Core
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-BE-04
 * @tc      TC-PLT01-005-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository sends parametrised SQL (values only as bindings), saves with ON CONFLICT DO NOTHING
 * so a second identical request is refused by the database itself, and maps rows back to records. No database runs here;
 * a recording fake of the SQL door is used.
 * Runs on a real PostgreSQL (npm run test:int) since DEF-PLT-002; the case names are unchanged.
 */
import { randomUUID as id } from 'node:crypto';
import { useRepoWorld } from '../../../../../tests/integration/repo.world.js';
import { IdempotencyRecord } from '../../models/idempotency-record.model.js';
import { IdempotencyRecordRepository } from './contract.js';
import { DatabaseIdempotencyRecordRepository } from './database.js';

const world = useRepoWorld();
const repo = () => new DatabaseIdempotencyRecordRepository(world.tenants, world.jobs);
const HOSTILE = "k'; drop table x;--";
const make = (tenant: string, over: Record<string, unknown> = {}) => IdempotencyRecord.from({ id: id(), tenant_id: tenant, key: HOSTILE, route: 'POST /orders', caller_id: id(), result_status: 201, result_body_ref: 'ref-1', created_at: '2026-12-27T10:00:00.000Z', ...over } as never);
const save = (tenant: string, record: IdempotencyRecord) => world.as(tenant, () => repo().save(record));

describe('DatabaseIdempotencyRecordRepository', () => {
  it('implements the contract', () => {
    expect(repo()).toBeInstanceOf(IdempotencyRecordRepository);
  });

  it('find selects by tenant, caller, route and key as bindings and maps the row (a Date becomes text)', async () => {
    const tenant = id();
    const record = make(tenant);
    await save(tenant, record);
    world.seen.length = 0;
    const found = await world.as(tenant, () => repo().find(tenant, record.caller_id, 'POST /orders', HOSTILE));
    expect(world.seen[0]!.sql).toMatch(/from idempotency_record where tenant_id = \? and caller_id = \? and route = \? and key = \?/);
    expect(world.seen[0]!.bindings.slice(0, 4)).toEqual([tenant, record.caller_id, 'POST /orders', HOSTILE]);
    expect(found?.created_at).toBe('2026-12-27T10:00:00.000Z');
    expect(found).toMatchObject({ id: record.id, key: HOSTILE, result_status: 201, result_body_ref: 'ref-1' });
    expect(await world.as(id(), () => repo().find(tenant, record.caller_id, 'POST /orders', HOSTILE))).toBeUndefined();
  });

  it('find gives undefined when there is no row', async () => {
    const tenant = id();
    expect(await world.as(tenant, () => repo().find(tenant, id(), 'R', 'k'))).toBeUndefined();
  });

  it('save inserts with ON CONFLICT DO NOTHING; one row written is true, none is false', async () => {
    const tenant = id();
    const record = make(tenant);
    expect(await save(tenant, record)).toBe(true);
    expect(world.seen[0]!.sql).toMatch(/insert into idempotency_record/);
    expect(world.seen[0]!.sql).toMatch(/on conflict \(tenant_id, caller_id, route, key\) do nothing/);
    expect(await save(tenant, make(tenant, { caller_id: record.caller_id }))).toBe(false);
    expect(await world.read(tenant, 'select id from idempotency_record')).toEqual([{ id: record.id }]);
  });

  it('never puts a value in the SQL text (a hostile key stays a binding)', async () => {
    const tenant = id();
    await save(tenant, make(tenant));
    expect(world.seen[0]!.sql).not.toContain('drop table');
    expect(world.seen[0]!.bindings).toContain(HOSTILE);
  });

  it('purgeOlderThan deletes by the cutoff and returns the number removed', async () => {
    const tenants = [id(), id()];
    for (const tenant of tenants) for (let i = 0; i < 2; i++) await save(tenant, make(tenant, { created_at: '2020-01-01T00:00:00.000Z' }));
    const kept = make(tenants[0]!, { created_at: '2020-06-01T00:00:00.000Z' });
    await save(tenants[0]!, kept);
    world.seen.length = 0;
    expect(await repo().purgeOlderThan(new Date('2020-02-01T00:00:00.000Z'))).toBe(4);
    expect(world.seen[0]!.sql).toMatch(/delete from idempotency_record where created_at < \?/);
    expect(world.seen[0]!.bindings).toEqual(['2020-02-01T00:00:00.000Z']);
    expect(await world.read(tenants[0]!, 'select id from idempotency_record')).toEqual([{ id: kept.id }]);
  });

  it('does not hide a database failure', async () => {
    const dead = world.dead();
    const broken = new DatabaseIdempotencyRecordRepository(dead.tenants, dead.jobs);
    await expect(world.as(id(), () => broken.find(id(), id(), 'R', 'k'))).rejects.toThrow(/ECONNREFUSED/);
  });
});
