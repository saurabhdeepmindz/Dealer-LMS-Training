/**
 * @file    certificate.tenancy.spec.ts
 * @module  Tests
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-09
 * @tc      supporting test (tenancy); TC-CUS07-002-S06
 * @ac      AC-SEC-CUS-07-X-06, AC-SEC-CUS-16-01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the three certificate tables (certificate, certificate_file, serial_counter) are on the tenancy probe list: another tenant gets no row of the owner and changes
 * none, one tenant's serial counter never moves another's, a customer cannot read another customer's certificate, the probe plants real rows, and it fails and names the table
 * when the tenant filter of a repository is taken out.
 */
import { describe, expect, it } from 'vitest';
import { InMemoryCertificateRepository } from '@libs/certificates';
import { CertificateTenancyEntries } from './certificate.tenancy.js';
import { CERTIFICATE_PROBE_TABLES, TenancyProbe } from './tenancy-probe.js';

const A = { tenantId: 'tenant-aaaa', unitId: 'unit-a1' };
const B = { tenantId: 'tenant-bbbb', unitId: 'unit-b1' };
const make = (certificates?: InMemoryCertificateRepository) => new CertificateTenancyEntries().register(certificates ? { certificates } : {});

describe('the certificate tables of EPIC-CUS-07 in the tenancy probe', () => {
  it('lists the three tables and has a probe resource for each', () => {
    expect([...CERTIFICATE_PROBE_TABLES]).toEqual(['certificate', 'certificate_file', 'serial_counter']);
    expect(Object.isFrozen(CERTIFICATE_PROBE_TABLES)).toBe(true);
    expect(make().resources.map((r) => r.name)).toEqual([...CERTIFICATE_PROBE_TABLES]);
  });

  it('crossTenantRead: tenant B gets no row of tenant A and no error text names tenant A, in both directions (TC-CUS07-002-S06)', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantRead(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantRead(world.resources, B, A)).toEqual([]);
    expect(world.errors.join(' ')).not.toMatch(/tenant-aaaa|tenant-bbbb/);
  });

  it('crossTenantWrite: tenant B changes no row of tenant A and the value held stays as it was', async () => {
    const world = make();
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    expect(await probe.crossTenantWrite(world.resources, A, B)).toEqual([]);
    expect(await probe.crossTenantWrite(world.resources, B, A)).toEqual([]);
  });

  it('plants real rows: the owner reads its own rows (a probe that sees nothing proves nothing)', async () => {
    const world = make();
    const found = await new TenancyProbe(world.runAs, { unitProbes: false }).crossTenantRead(world.resources, A, B);
    expect(found.filter((f) => f.probe === 'owner-cannot-read')).toEqual([]);
    expect(await world.certificates.countByStatus('tenant-aaaa')).toEqual({ issued: 1, revoked: 0 });
  });

  it('a customer cannot read another customer certificate inside the same tenant', async () => {
    const world = make();
    await world.runAs(A, async () => {
      expect(await world.certificates.findCurrent('tenant-aaaa', 'cu-other')).toBeUndefined();
    });
    const id = await world.resources[0]!.plant(A);
    expect(await world.certificates.findOwned('tenant-aaaa', 'cu-not-me', id)).toBeUndefined();
  });

  it('fails when the control is removed: a certificate repository that ignores the tenant is named', async () => {
    class Leaky extends InMemoryCertificateRepository {
      override async findCurrent(_t: string, customerId: string) { return (await super.findCurrent('tenant-aaaa', customerId)) ?? super.findCurrent('tenant-bbbb', customerId); }
      override async markRevoked(_t: string, certificateId: string) { return (await super.markRevoked('tenant-aaaa', certificateId)) + (await super.markRevoked('tenant-bbbb', certificateId)); }
    }
    const world = make(new Leaky());
    const probe = new TenancyProbe(world.runAs, { unitProbes: false });
    const reads = await probe.crossTenantRead(world.resources, A, B);
    const writes = await probe.crossTenantWrite(world.resources, A, B);
    expect(reads.map((f) => f.resource)).toContain('certificate');
    expect(writes.map((f) => f.resource)).toContain('certificate');
  });
});
