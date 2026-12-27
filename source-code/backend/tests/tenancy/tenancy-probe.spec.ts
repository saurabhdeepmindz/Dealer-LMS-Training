/**
 * @file    tenancy-probe.spec.ts
 * @module  Tests
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-18
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the probe tries to read and change another tenant's (or another unit's) record by its id for every registered
 * resource and reports each resource that gives it up; a resource that keeps tenants apart passes, one that does not is named.
 */
import { describe, expect, it } from 'vitest';
import { TenancyProbe } from './tenancy-probe.js';
import type { ProbeResource, RunAs } from './tenancy-probe.js';

type Row = { id: string; tenantId: string; unitId: string; value: string };

/** A small table. `leaky` ignores the tenant, `unitBlind` ignores the unit. */
function table(name: string, mode: 'safe' | 'leaky' | 'unitBlind' | 'leakyWrite'): { resource: ProbeResource; runAs: RunAs } {
  const rows: Row[] = [];
  let who = { tenantId: '', unitId: '' };
  let n = 0;
  const runAs: RunAs = async (scope, work) => {
    const before = who;
    who = scope;
    try { return await work(); } finally { who = before; }
  };
  const visible = (r: Row) => mode === 'leaky' || (r.tenantId === who.tenantId && (mode === 'unitBlind' || r.unitId === who.unitId));
  const resource: ProbeResource = {
    name,
    async plant(scope) { n += 1; const id = `${name}-${n}`; rows.push({ id, tenantId: scope.tenantId, unitId: scope.unitId, value: 'original' }); return id; },
    async read(id) { const r = rows.find((x) => x.id === id && visible(x)); return r ? { ...r } : undefined; },
    async write(id) {
      const r = rows.find((x) => x.id === id && (mode === 'leakyWrite' ? true : visible(x)));
      if (!r) return false;
      r.value = 'changed';
      return true;
    },
    async value(id) { return rows.find((x) => x.id === id)?.value; },
  };
  return { resource, runAs };
}
const A = { tenantId: 't-A', unitId: 'u-A1' };
const B = { tenantId: 't-B', unitId: 'u-B1' };

describe('TenancyProbe.crossTenantRead', () => {
  it('passes a resource that keeps tenants and units apart', async () => {
    const { resource, runAs } = table('course', 'safe');
    expect(await new TenancyProbe(runAs).crossTenantRead([resource], A, B)).toEqual([]);
  });

  it('names a resource that gives a record to another tenant', async () => {
    const { resource, runAs } = table('lesson', 'leaky');
    const found = await new TenancyProbe(runAs).crossTenantRead([resource], A, B);
    expect(found).toEqual([{ resource: 'lesson', probe: 'other-tenant-read' }, { resource: 'lesson', probe: 'other-unit-read' }]);
  });

  it('names a resource that gives a record to another unit of the same tenant', async () => {
    const { resource, runAs } = table('lesson', 'unitBlind');
    const found = await new TenancyProbe(runAs).crossTenantRead([resource], A, B);
    expect(found.map((f) => f.probe)).toEqual(['other-unit-read']);
  });

  it('checks the owner can still read its own record (a probe that sees nothing anywhere proves nothing)', async () => {
    const broken: ProbeResource = { name: 'ghost', plant: async () => 'g-1', read: async () => undefined, write: async () => false, value: async () => 'original' };
    const found = await new TenancyProbe(async (_s, w) => w()).crossTenantRead([broken], A, B);
    expect(found).toEqual([{ resource: 'ghost', probe: 'owner-cannot-read' }]);
  });

  it('checks every registered resource and reports each one', async () => {
    const good = table('a', 'safe');
    const bad = table('b', 'leaky');
    const probe = new TenancyProbe(async (s, w) => (await good.runAs(s, () => bad.runAs(s, w))));
    const found = await probe.crossTenantRead([good.resource, bad.resource], A, B);
    expect([...new Set(found.map((f) => f.resource))]).toEqual(['b']);
  });

  it('refuses an empty list, two callers of the same tenant and unit, or a missing tenant', async () => {
    const { resource, runAs } = table('course', 'safe');
    const probe = new TenancyProbe(runAs);
    await expect(probe.crossTenantRead([], A, B)).rejects.toThrow(/resource/);
    await expect(probe.crossTenantRead([resource], A, A)).rejects.toThrow(/different/);
    await expect(probe.crossTenantRead([resource], { tenantId: '', unitId: 'x' }, B)).rejects.toThrow(/tenant/);
  });
});

describe('TenancyProbe.crossTenantWrite', () => {
  it('passes a resource where another tenant cannot change the record, and the value stays', async () => {
    const { resource, runAs } = table('course', 'safe');
    expect(await new TenancyProbe(runAs).crossTenantWrite([resource], A, B)).toEqual([]);
  });

  it('names a resource where another tenant changes a record', async () => {
    const { resource, runAs } = table('lesson', 'leakyWrite');
    const found = await new TenancyProbe(runAs).crossTenantWrite([resource], A, B);
    expect(found).toEqual([{ resource: 'lesson', probe: 'other-tenant-write' }, { resource: 'lesson', probe: 'other-unit-write' }]);
  });

  it('names a resource that answers "not changed" but whose value moved (the answer is not trusted, the value is)', async () => {
    let held = 'original';
    const liar: ProbeResource = { name: 'liar', plant: async () => 'l-1', read: async () => ({}), write: async () => { held = 'changed'; return false; }, value: async () => held };
    const found = await new TenancyProbe(async (_s, w) => w()).crossTenantWrite([liar], A, B);
    expect(found.map((f) => f.probe)).toEqual(['other-tenant-write']);
  });

  it('names a resource where another unit of the same tenant changes a record', async () => {
    const { resource, runAs } = table('lesson', 'unitBlind');
    const found = await new TenancyProbe(runAs).crossTenantWrite([resource], A, B);
    expect(found.map((f) => f.probe)).toEqual(['other-unit-write']);
  });
});

describe('TenancyProbe.assertNone', () => {
  it('throws with the name of each leaking resource, and is silent for none', () => {
    expect(() => TenancyProbe.assertNone([])).not.toThrow();
    expect(() => TenancyProbe.assertNone([{ resource: 'lesson', probe: 'other-tenant-read' }])).toThrow(/lesson.*other-tenant-read/);
  });
});
