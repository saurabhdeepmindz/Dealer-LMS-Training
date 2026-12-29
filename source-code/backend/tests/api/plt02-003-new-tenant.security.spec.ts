/**
 * @file    plt02-003-new-tenant.security.spec.ts
 * @module  Tests
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform administrator puts a new tenant into service by configuration and
 * content only", run against the built classes: the tenant filter (BaseModel), the file store with its per-tenant prefix, the per-tenant
 * secret names, the tenant resolver stand-in, the audit writer with its chain and the platform-action command.
 * Results go to docs/releases/R3/sprints/S05/test-results/security/.
 */
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { AuditChainHasher, AuditChainVerifier, AuditContextBuilder, AuditWriter, InMemoryAuditEntryRepository } from '@libs/audit';
import { LogMasker } from '@libs/common';
import { BaseModel, TenantContext } from '@libs/database';
import { ChecksumGuard, FileChecker, FileStore, InMemoryFileStorage } from '@libs/infrastructure';
import type { StoredFileRow } from '@libs/infrastructure';
import { InMemoryTenantResolver } from '@libs/tenants';
import { PLATFORM_TENANT_ID } from '../../libs/database/src/index.js';
import { RecordPlatformActionCommand } from '../../apps/control-panel/src/commands/record-platform-action.command.js';
import { NewTenantIsolationProbe } from '../tenancy/new-tenant-isolation.probe.js';
import type { NewTenantWorld } from '../tenancy/new-tenant-isolation.probe.js';
import type { ProbeResource } from '../tenancy/tenancy-probe.js';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 2, 0, 0, 0, 2, 8, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function realWorld(): NewTenantWorld {
  const tenant = new TenantContext();
  type Row = { id: string; tenant_id: string; unit_id: string; value: string };
  const table: Row[] = [];
  class Note extends BaseModel { static override readonly unitColumn: string | null = 'unit_id'; }
  const query = (rows: Row[]) => {
    let out = rows;
    return { where(col: string, v: unknown) { out = out.filter((r) => (r as unknown as Record<string, unknown>)[col] === v); return this; }, rows: () => out };
  };
  let n = 0;
  const resource: ProbeResource = {
    name: 'note',
    async plant(scope) { n += 1; const row = { id: `note-${n}`, tenant_id: tenant.requireTenant(), unit_id: scope.unitId, value: 'original' }; table.push(row); return row.id; },
    async read(id) { return Note.forTenant(query(table.filter((r) => r.id === id))).rows()[0]; },
    async write(id) { const hit = Note.forTenant(query(table.filter((r) => r.id === id))).rows()[0]; if (!hit) return false; hit.value = 'changed'; return true; },
    async value(id) { return table.find((r) => r.id === id)?.value; },
  };
  const rows: StoredFileRow[] = [];
  let f = 0;
  const store = new FileStore(
    new FileChecker({ allowed: ['png'], maxBytes: 1000 }), new ChecksumGuard(), new InMemoryFileStorage(),
    { save: async (r) => void rows.push(r), find: async (t, id) => rows.find((r) => r.tenantId === t && r.id === id) ?? null },
    undefined, () => `file_${(f += 1)}`,
  );
  const resolver = new InMemoryTenantResolver();
  resolver.seed({ tenantId: 't-old', code: 'old', status: 'open', hosts: ['learn.old.example.test'], keyIds: ['k-old'] });
  const root = Buffer.alloc(32, 7);
  return {
    runAs: (scope, work) => tenant.run(scope, work),
    resource,
    async createTenant(config) {
      const tenantId = `t-${String(config.code)}`;
      resolver.seed({ tenantId, code: String(config.code), status: 'configured', hosts: [`learn.${String(config.code)}.example.test`], keyIds: [`k-${String(config.code)}`] });
      return { tenantId };
    },
    async serviceCount() { return 4; },
    async storeFile(tenantId) { await store.put({ tenantId, userId: 'u-1' }, { name: 'logo.png', bytes: png }); return rows[rows.length - 1]?.storageKey ?? ''; },
    secretName: (tenantId) => `tenant/${tenantId}/signing`,
    async getKey(name) { return createHmac('sha256', root).update(name).digest(); },
  };
}

describe('US-PLT02-003 security tests', () => {
  /** @tc TC-PLT02-003-S01 @ac AC-US-PLT02-003-05 @owasp AC-SEC-PLT02-X-14
   * Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. */
  it('TC-PLT02-003-S01 a tenant created by configuration is separate from its first request: filter, file prefix and secrets', async () => {
    const probe = new NewTenantIsolationProbe(realWorld());
    const created = await probe.createByConfig({ code: 'newco', languages: ['en'], brandColour: '#123456' });
    await probe.assertSameServiceCount(created);
    await probe.assertSeparateData({ tenantId: 't-old', unitId: 'u-old' }, { tenantId: created.tenantId, unitId: 'u-new' });
    await probe.assertOwnFilePrefix(created.tenantId);
    await probe.assertOwnSecrets(created.tenantId, 't-old');
  });

  it('TC-PLT02-003-S01 the probe sees a leak: a model that forgets the tenant filter, a shared file prefix and a shared secret are all named', async () => {
    const leaky = realWorld();
    const shared: NewTenantWorld = {
      ...leaky,
      resource: { ...leaky.resource, async read(id) { return leaky.resource.value(id).then((v) => (v === undefined ? undefined : { id })); } },
      async storeFile() { return 'common/file-1'; },
      secretName: () => 'tenant/common/signing',
    };
    const probe = new NewTenantIsolationProbe(shared);
    await expect(probe.assertSeparateData({ tenantId: 't-old', unitId: 'u-old' }, { tenantId: 't-newco', unitId: 'u-new' })).rejects.toThrow(/note/);
    await expect(probe.assertOwnFilePrefix('t-newco')).rejects.toThrow(/prefix/);
    await expect(probe.assertOwnSecrets('t-newco', 't-old')).rejects.toThrow(/secret/);
  });

  /** @tc TC-PLT02-003-S02 @ac AC-US-PLT02-003-06 @owasp AC-SEC-PLT02-X-15
   * Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. */
  it('TC-PLT02-003-S02 an environment change, a deployment and a tenant creation each write an audit entry with who, what, when and from where, and the chain verifies', async () => {
    const repo = new InMemoryAuditEntryRepository();
    const hasher = new AuditChainHasher({ async getKey() { return Buffer.alloc(32, 3); } });
    let n = 0;
    let clock = Date.parse('2026-12-27T10:00:00.000Z');
    const writer = new AuditWriter(new AuditContextBuilder(), hasher, repo, new LogMasker(), () => (clock += 1000), () => `e-${(n += 1)}`);
    const printed: string[] = [];
    const command = new RecordPlatformActionCommand(writer, { run: (work) => work() }, (l) => void printed.push(l));
    const base = ['--target=staging', '--operator=ops-pipeline', '--tenant=platform', '--from=203.0.113.7'];
    for (const kind of ['environment-change', 'deployment', 'tenant-creation']) await command.run([`--kind=${kind}`, ...base]);
    expect(printed).toEqual(['e-1', 'e-2', 'e-3']);
    expect(repo.rows).toHaveLength(3);
    for (const row of repo.rows) {
      expect(row.actor_id).toBe('ops-pipeline');
      expect(row.tenant_id).toBe(PLATFORM_TENANT_ID);
      expect(row.what).toContain('203.0.113.7');
      expect(Number.isNaN(Date.parse(row.occurred_at))).toBe(false);
    }
    expect(repo.rows.map((r) => r.what.split(':')[0])).toEqual(['platform action environment-change', 'platform action deployment', 'platform action tenant-creation']);
    expect((await new AuditChainVerifier(repo, hasher).verify(PLATFORM_TENANT_ID)).ok).toBe(true);
  });

  it('TC-PLT02-003-S02 an action without a known source or operator writes no entry and prints nothing', async () => {
    const repo = new InMemoryAuditEntryRepository();
    const hasher = new AuditChainHasher({ async getKey() { return Buffer.alloc(32, 3); } });
    const writer = new AuditWriter(new AuditContextBuilder(), hasher, repo, new LogMasker(), () => Date.now(), () => 'e-1');
    const printed: string[] = [];
    const command = new RecordPlatformActionCommand(writer, { run: (work) => work() }, (l) => void printed.push(l));
    await expect(command.run(['--kind=deployment', '--target=staging', '--operator=ops-pipeline', '--tenant=platform'])).rejects.toThrow(/--from/);
    await expect(command.run(['--kind=deployment', '--target=staging', '--tenant=platform', '--from=203.0.113.7'])).rejects.toThrow(/--operator/);
    expect(repo.rows).toHaveLength(0);
    expect(printed).toEqual([]);
  });
});
