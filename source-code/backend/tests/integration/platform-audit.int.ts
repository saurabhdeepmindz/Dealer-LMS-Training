/**
 * @file    platform-audit.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-006
 * @since   2026-12-29
 *
 * In plain words: a deployment or an environment change belongs to no dealer. It is stored under one reserved id on
 * PostgreSQL, no dealer reads it, and no tenant's data can ever be stored under that id.
 */
import { randomUUID as id } from 'node:crypto';
import { RecordPlatformActionCommand } from '../../apps/control-panel/src/commands/record-platform-action.command.js';
import { AuditChainHasher, AuditChainVerifier, AuditContextBuilder, AuditWriter, DatabaseAuditEntryRepository } from '../../libs/audit/src/index.js';
import { PLATFORM_TENANT_ID } from '../../libs/database/src/index.js';
import { useRepoWorld } from './repo.world.js';

const world = useRepoWorld();
const hasher = new AuditChainHasher({ getKey: async () => Buffer.alloc(32, 4) });
const repo = () => new DatabaseAuditEntryRepository(world.tenants);
const writer = () => new AuditWriter(new AuditContextBuilder(), hasher, repo(), { maskLine: (l) => l }, () => Date.now(), id, world.tx);
const rows = (tenantId: string) => world.read(tenantId, 'select tenant_id, actor_id, what, occurred_at from audit_entry order by occurred_at, id');

describe('DEF-PLT-006 platform actions on PostgreSQL', () => {
  it('a change, a deployment and a tenant creation are stored under the reserved id, apart from every dealer', async () => {
    const dealer = id();
    await world.as(dealer, () => writer().record({ kind: 'action', what: 'a dealer action', result: 'applied', actorId: 'u-1', tenantId: dealer }));
    const printed: string[] = [];
    const command = new RecordPlatformActionCommand(writer(), world.tx, (l) => void printed.push(l));
    const kinds = ['environment-change', 'deployment', 'tenant-creation'];
    for (const kind of kinds) await command.run([`--kind=${kind}`, '--target=staging', '--operator=ops-pipeline', '--tenant=platform', '--from=203.0.113.7']);

    const stored = await rows(PLATFORM_TENANT_ID);
    expect(printed).toHaveLength(3);
    expect(stored.map((r) => r.what.split(':')[0])).toEqual(kinds.map((k) => `platform action ${k}`));
    for (const row of stored) {
      expect([row.tenant_id, row.actor_id]).toEqual([PLATFORM_TENANT_ID, 'ops-pipeline']);
      expect(row.what).toContain('203.0.113.7');
      expect(row.occurred_at).toBeInstanceOf(Date);
    }
    expect((await world.as(PLATFORM_TENANT_ID, () => new AuditChainVerifier(repo(), hasher).verify(PLATFORM_TENANT_ID))).ok).toBe(true);
    expect((await rows(dealer)).map((r) => r.what)).toEqual(['a dealer action']);
  });

  it('every tenant table but the audit trail refuses a row of the reserved id', async () => {
    const tables = (await world.read(id(), "select c.table_name from information_schema.columns c join information_schema.tables t using (table_schema, table_name) where c.table_schema = current_schema() and c.column_name = 'tenant_id' and t.table_type = 'BASE TABLE' order by 1")).map((r) => r.table_name as string);
    const guarded = (await world.read(id(), "select conrelid::regclass::text as table_name, pg_get_constraintdef(oid) as rule from pg_constraint where conname like '%\\_real\\_tenant'")) as { table_name: string; rule: string }[];
    expect(tables.length).toBeGreaterThan(20);
    expect(guarded.map((g) => g.table_name).sort()).toEqual(tables.filter((t) => t !== 'audit_entry').sort());
    for (const g of guarded) expect(g.rule).toContain(PLATFORM_TENANT_ID);
    await expect(
      world.read(PLATFORM_TENANT_ID, "insert into progress (id, tenant_id, customer_id, lesson_id, state, tip_index, saved_at) values (?, ?, ?, ?, 'seen', 0, now()) returning 1", [id(), PLATFORM_TENANT_ID, id(), id()]),
    ).rejects.toThrow(/progress_real_tenant/);
  });
});
