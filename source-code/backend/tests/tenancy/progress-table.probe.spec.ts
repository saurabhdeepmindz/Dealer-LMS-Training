/**
 * @file    progress-table.probe.spec.ts
 * @module  Tests
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-13
 * @tc      supporting test (tenancy)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the progress table of EPIC-CUS-02 is on the tenancy probe list: another tenant gets no row of the owner and changes none (crossTenantRead,
 * crossTenantWrite), the probe plants real rows, and it fails and names the table when the tenant filter of the repository is taken out.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryProgressRepository } from '@libs/learning';
import { progressTableWorld } from './progress-table.probe.js';
import { LEARNING_PROBE_TABLES, TenancyProbe } from './tenancy-probe.js';

const A = { tenantId: 'tenant-aaaa', unitId: 'unit-a1' };
const B = { tenantId: 'tenant-bbbb', unitId: 'unit-b1' };

describe('the progress table of EPIC-CUS-02 in the tenancy probe', () => {
  it('lists the progress table and has a probe resource for it', () => {
    expect([...LEARNING_PROBE_TABLES]).toEqual(['progress']);
    expect(Object.isFrozen(LEARNING_PROBE_TABLES)).toBe(true);
    expect(progressTableWorld().resources.map((r) => r.name)).toEqual(['progress']);
  });

  it('crossTenantRead: tenant B gets no row of tenant A and no error text names tenant A, in both directions', async () => {
    const world = progressTableWorld();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantRead(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('crossTenantWrite: tenant B changes no row of tenant A and the value held stays as it was', async () => {
    const world = progressTableWorld();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantWrite(world.resources, B, A)).toEqual([]);
  });

  it('plants real rows: the owner reads its own row (a probe that sees nothing proves nothing)', async () => {
    const world = progressTableWorld();
    const found = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(found.filter((f) => f.probe === 'owner-cannot-read')).toEqual([]);
    expect(world.repository.rows.length).toBeGreaterThan(0);
  });

  it('fails when the control is removed: a progress repository that ignores the tenant is named', async () => {
    class Leaky extends InMemoryProgressRepository {
      override async listByCustomer(_tenantId: string, customerId: string) { return this.rows.filter((r) => r.customer_id === customerId); }
      override async findForUpdate(_tenantId: string, customerId: string, lessonId: string) { return this.rows.find((r) => r.customer_id === customerId && r.lesson_id === lessonId); }
      override async upsertStep(tenantId: string, row: never) { const r = this.rows.find((x) => x.id === (row as { id: string }).id); if (!r) return super.upsertStep(tenantId, row); r.state = (row as { state: 'seen' | 'skipped' | 'done' }).state; return r; }
    }
    const world = progressTableWorld(new Leaky());
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    const reads = await probe.crossTenantRead(world.resources, A, B);
    const writes = await probe.crossTenantWrite(world.resources, A, B);
    expect(reads).toEqual([{ resource: 'progress', probe: 'other-tenant-read' }]);
    expect(writes).toEqual([{ resource: 'progress', probe: 'other-tenant-write' }]);
    expect(() => TenancyProbe.assertNone([...reads, ...writes])).toThrow(/progress/);
  });
});
