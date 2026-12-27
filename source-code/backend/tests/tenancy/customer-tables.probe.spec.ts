/**
 * @file    customer-tables.probe.spec.ts
 * @module  Tests
 * @story   US-CUS01-003
 * @subtask ST-CUS01-003-BE-15
 * @tc      TC-CUS01-003-S04 (supporting)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the tenancy probe walks the customer tables: as tenant B it reads no row of tenant A, changes none, and no error text names the other tenant; and it names a table that leaks, so it fails when the tenant filter is removed.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryCustomerRepository, InMemoryOneTimeCodeRepository, InMemoryRegistrationRepository } from '@libs/identity';
import { customerTablesWorld } from './customer-tables.probe.js';
import { CUSTOMER_PROBE_TABLES, TenancyProbe } from './tenancy-probe.js';

const A = { tenantId: 'tenant-aaaa', unitId: 'unit-a1' };
const B = { tenantId: 'tenant-bbbb', unitId: 'unit-b1' };
const PROBED = ['registration', 'customer', 'consent_notice', 'consent_record', 'one_time_code'];

describe('the customer tables of EPIC-CUS-01 in the tenancy probe', () => {
  it('lists the five tables of the epic', () => {
    expect([...CUSTOMER_PROBE_TABLES].sort()).toEqual(['consent_notice', 'consent_record', 'customer', 'one_time_code', 'registration']);
    expect(Object.isFrozen(CUSTOMER_PROBE_TABLES)).toBe(true);
  });

  it('has a probe resource for each of the five tables', () => {
    expect(customerTablesWorld().resources.map((r) => r.name)).toEqual(PROBED);
    for (const name of PROBED) expect(CUSTOMER_PROBE_TABLES).toContain(name);
  });

  it('crossTenantRead: tenant B gets no row of tenant A and no error text names tenant A, in both directions', async () => {
    const world = customerTablesWorld();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantRead(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('crossTenantWrite: tenant B changes no row of tenant A and the values held stay as they were', async () => {
    const world = customerTablesWorld();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantWrite(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('plants real rows: the owner reads its own row of every table (a probe that sees nothing proves nothing)', async () => {
    const world = customerTablesWorld();
    const found = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(found.filter((f) => f.probe === 'owner-cannot-read')).toEqual([]);
    expect(world.repositories.registrations.rows.length).toBeGreaterThan(0);
    expect(world.repositories.customers.rows.length).toBeGreaterThan(0);
    expect(world.repositories.records.rows.length).toBeGreaterThan(0);
    expect(world.repositories.notices.rows.length).toBeGreaterThan(0);
    expect(world.repositories.codes.rows.length).toBeGreaterThan(0);
  });

  it('fails when the control is removed: a customer table that ignores the tenant is named', async () => {
    class LeakyCustomers extends InMemoryCustomerRepository {
      override async findById(_tenantId: string, id: string) { return this.rows.find((r) => r.id === id); }
      override async setLanguage(_tenantId: string, id: string, from: string, to: string) { const r = this.rows.find((x) => x.id === id); if (!r || r.language !== from) return 0; r.language = to; return 1; }
    }
    const world = customerTablesWorld({ customers: new LeakyCustomers() });
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    const reads = await probe.crossTenantRead(world.resources, A, B);
    const writes = await probe.crossTenantWrite(world.resources, A, B);
    expect(reads).toEqual([{ resource: 'customer', probe: 'other-tenant-read' }]);
    expect(writes).toEqual([{ resource: 'customer', probe: 'other-tenant-write' }]);
    expect(() => TenancyProbe.assertNone([...reads, ...writes])).toThrow(/customer/);
  });

  it('fails when the tenant filter of the registration table is removed', async () => {
    class LeakyRegistrations extends InMemoryRegistrationRepository {
      override async findByHandleHash(_tenantId: string, handleHash: string) { return this.rows.find((r) => r.handle_hash === handleHash); }
    }
    const world = customerTablesWorld({ registrations: new LeakyRegistrations() });
    const reads = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(reads).toEqual([{ resource: 'registration', probe: 'other-tenant-read' }]);
  });

  it('fails when the tenant filter of the one-time code table is removed', async () => {
    class LeakyCodes extends InMemoryOneTimeCodeRepository {
      override async latestFor(_tenantId: string, registrationId: string) { return this.rows.find((r) => r.registration_id === registrationId); }
      override async markUnsent(_tenantId: string, id: string) { const r = this.rows.find((x) => x.id === id); if (!r) return 0; r.status = 'unsent'; return 1; }
    }
    const world = customerTablesWorld({ codes: new LeakyCodes() });
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([{ resource: 'one_time_code', probe: 'other-tenant-read' }]);
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([{ resource: 'one_time_code', probe: 'other-tenant-write' }]);
  });

  it('keeps the unit probes for the tables that need them: with the default options the other-unit probes still run', async () => {
    const world = customerTablesWorld();
    const found = await new TenancyProbe(world.runAs).crossTenantRead(world.resources, A, B);
    expect(new Set(found.map((f) => f.probe))).toEqual(new Set(['other-unit-read']));
  });
});
