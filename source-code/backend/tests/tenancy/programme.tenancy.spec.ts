/**
 * @file    programme.tenancy.spec.ts
 * @module  Tests
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-IN-01
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the programme and its module switches of EPIC-CUS-03 in the tenancy probe: tenant B reads none of tenant A's stages and none of A's switches in either direction, nothing of tenant A can be changed from B, the probe plants real programmes so a probe that sees nothing proves nothing, and the probe fails and names the resource when a source ignores the tenant.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryProgrammeSource } from '@libs/learning';
import { ProgrammeTenancyCases } from './programme.tenancy.js';
import { PROGRAMME_PROBE_RESOURCES, TenancyProbe } from './tenancy-probe.js';

const A = { tenantId: 'tenant-aaaa', unitId: 'unit-a1' };
const B = { tenantId: 'tenant-bbbb', unitId: 'unit-b1' };
const make = (source?: InMemoryProgrammeSource) => new ProgrammeTenancyCases().register(source ? { source } : {});

describe('the programme of EPIC-CUS-03 in the tenancy probe', () => {
  it('lists the two resources of the programme route and has a probe resource for each', () => {
    expect([...PROGRAMME_PROBE_RESOURCES]).toEqual(['programme', 'programme_modules']);
    expect(Object.isFrozen(PROGRAMME_PROBE_RESOURCES)).toBe(true);
    expect(make().resources.map((r) => r.name)).toEqual([...PROGRAMME_PROBE_RESOURCES]);
  });

  it('crossTenantRead: tenant B gets no stage and no switch of tenant A and no error text names tenant A, in both directions (API-PRG-01)', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantRead(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('crossTenantWrite: nothing of tenant A is changed from tenant B (the programme is read-only for a customer)', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantWrite(world.resources, B, A)).toEqual([]);
  });

  it('plants real programmes: the owner reads its own stage and sees its own module switch (a probe that sees nothing proves nothing)', async () => {
    const world = make();
    const found = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(found.filter((f) => f.probe === 'owner-cannot-read')).toEqual([]);
    expect((await world.source.readPublished({ tenantId: 'tenant-aaaa' })).stages).toHaveLength(1);
  });

  it('fails when the control is removed: a source that ignores the tenant is named', async () => {
    class Leaky extends InMemoryProgrammeSource {
      override async readPublished() { return super.readPublished({ tenantId: 'tenant-aaaa' }); }
    }
    const world = make(new Leaky());
    const reads = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(reads).toContainEqual({ resource: 'programme', probe: 'other-tenant-read' });
  });
});
