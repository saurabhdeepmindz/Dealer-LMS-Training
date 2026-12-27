/**
 * @file    new-tenant-isolation.probe.spec.ts
 * @module  Tests
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-12
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the probe that checks a tenant created by configuration is separate from the first request: the tenant filter, its
 * own file prefix and its own secrets; the service count does not change. The tests also show the probe SEES a leak.
 */
import { describe, expect, it } from 'vitest';
import { NewTenantIsolationProbe } from './new-tenant-isolation.probe.js';
import type { NewTenantWorld } from './new-tenant-isolation.probe.js';
import type { ProbeResource, RunAs } from './tenancy-probe.js';

type Row = { id: string; tenantId: string; unitId: string; value: string };
function world(over: { leaky?: boolean; sharedPrefix?: boolean; sharedSecret?: boolean; grow?: boolean } = {}) {
  const rows: Row[] = [];
  let who = { tenantId: '', unitId: '' };
  let n = 0;
  let services = 4;
  const runAs: RunAs = async (scope, work) => {
    const before = who;
    who = scope;
    try { return await work(); } finally { who = before; }
  };
  const visible = (r: Row) => over.leaky === true || (r.tenantId === who.tenantId && r.unitId === who.unitId);
  const resource: ProbeResource = {
    name: 'note',
    async plant(scope) { n += 1; rows.push({ id: `n-${n}`, tenantId: scope.tenantId, unitId: scope.unitId, value: 'original' }); return `n-${n}`; },
    async read(id) { return rows.find((r) => r.id === id && visible(r)); },
    async write(id) { const r = rows.find((x) => x.id === id && visible(x)); if (!r) return false; r.value = 'changed'; return true; },
    async value(id) { return rows.find((r) => r.id === id)?.value; },
  };
  const w: NewTenantWorld = {
    runAs,
    resource,
    async createTenant(config) { if (over.grow) services += 1; return { tenantId: `t-${String(config.code)}` }; },
    async serviceCount() { return services; },
    async storeFile(tenantId) { return over.sharedPrefix ? 'shared/file-1' : `${tenantId}/file-1`; },
    secretName: (tenantId) => (over.sharedSecret ? 'tenant/shared/signing' : `tenant/${tenantId}/signing`),
    async getKey(name) { return Buffer.from(name); },
  };
  return w;
}
const config = { code: 'newco', languages: ['en'], brandColour: '#123456' };
const existing = { tenantId: 't-old', unitId: 'u-old' };

describe('NewTenantIsolationProbe', () => {
  it('creates a tenant from data only and finds the same number of running services before and after', async () => {
    const created = await new NewTenantIsolationProbe(world()).createByConfig(config);
    expect(created.tenantId).toBe('t-newco');
    expect(created.servicesBefore).toBe(created.servicesAfter);
  });

  it('refuses a configuration that carries code (a function) or is not plain data', async () => {
    const probe = new NewTenantIsolationProbe(world());
    await expect(probe.createByConfig({ code: 'x', hook: () => 1 })).rejects.toThrow(/data only/);
    await expect(probe.createByConfig(null as never)).rejects.toThrow(/data only/);
    await expect(probe.createByConfig({ code: '' })).rejects.toThrow(/code/);
  });

  it('passes when the new tenant and the first tenant cannot read or change each other\'s records', async () => {
    await expect(new NewTenantIsolationProbe(world()).assertSeparateData(existing, { tenantId: 't-newco', unitId: 'u-new' })).resolves.toBeUndefined();
  });

  it('names the leak when a tenant can read another tenant\'s record', async () => {
    await expect(new NewTenantIsolationProbe(world({ leaky: true })).assertSeparateData(existing, { tenantId: 't-newco', unitId: 'u-new' })).rejects.toThrow(/note/);
  });

  it('passes when the stored file key starts with the tenant\'s own prefix, and fails when it does not', async () => {
    await expect(new NewTenantIsolationProbe(world()).assertOwnFilePrefix('t-newco')).resolves.toBeUndefined();
    await expect(new NewTenantIsolationProbe(world({ sharedPrefix: true })).assertOwnFilePrefix('t-newco')).rejects.toThrow(/prefix/);
  });

  it('passes when each tenant has its own secret path and key, and fails when they share one', async () => {
    await expect(new NewTenantIsolationProbe(world()).assertOwnSecrets('t-newco', 't-old')).resolves.toBeUndefined();
    await expect(new NewTenantIsolationProbe(world({ sharedSecret: true })).assertOwnSecrets('t-newco', 't-old')).rejects.toThrow(/secret/);
  });

  it('fails when creating the tenant started another service', async () => {
    await expect(new NewTenantIsolationProbe(world({ grow: true })).createByConfig(config).then((c) => new NewTenantIsolationProbe(world()).assertSameServiceCount(c))).rejects.toThrow(/service/);
  });

  it('refuses a tenant id that is not usable before it asks anything', async () => {
    const probe = new NewTenantIsolationProbe(world());
    for (const bad of ['', 'a/b', '../x', ' ']) await expect(probe.assertOwnFilePrefix(bad)).rejects.toThrow(/tenant id/);
  });
});
