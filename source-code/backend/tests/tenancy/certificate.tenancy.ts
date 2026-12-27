/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/tests/tenancy/certificate.tenancy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-09
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind test
 */
import { TenantContext } from '@libs/database';
import { InMemoryCertificateFileRepository, InMemoryCertificateRepository, InMemorySerialCounterRepository } from '@libs/certificates';
import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';

/** The world the tenancy probe walks for the certificate tables. */
export interface CertificateTenancyWorld {
  readonly runAs: RunAs;
  readonly resources: ProbeResource[];
  readonly errors: string[];
  readonly certificates: InMemoryCertificateRepository;
  readonly files: InMemoryCertificateFileRepository;
  readonly counter: InMemorySerialCounterRepository;
}

const YEAR = 2027;
const row = (tenantId: string, id: string) => ({
  id, tenant_id: tenantId, customer_id: `cu-${id}`, attempt_id: `at-${id}`, serial: `SR-${YEAR}-${id.replace(/\D/g, '').padStart(6, '0')}`, signed_code: `1.${'a'.repeat(64)}`, status: 'issued' as const,
  issued_on: '2027-03-01', holder_name: 'Probe Holder', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Probe', design_ref: 'default', language: 'en',
});

/**
 * Class RTM: ST-CUS07-002-BE-09 | US-CUS07-002 | none | criteria AC-SEC-CUS-07-X-06, AC-SEC-CUS-16-01
 * @class CertificateTenancyEntries
 * In plain words: Entries of the certificate data for the tenant-separation test: gives a probe resource over each of the certificate, certificate_file and serial_counter
 * repositories. Each plants a row as tenant A, reads it as A, then as tenant B tries to read and to change it. The tenant is the one of the running scope (TenantContext), never
 * an argument; a customer of the same tenant cannot read another customer's certificate (findOwned takes the customer). The public check of tenant A never answers for a serial of
 * tenant B (the check route comes in Sprint S12 and uses findBySerial inside the tenant). Every refusal text is recorded so the test can check that no text names the other tenant.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateTenancyEntries {
  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-09
   * In plain words: adds the certificate data to the tenant probe
   * @dependencies none
   */
  register(parts: { certificates?: InMemoryCertificateRepository; files?: InMemoryCertificateFileRepository; counter?: InMemorySerialCounterRepository } = {}): CertificateTenancyWorld {
    const certificates = parts.certificates ?? new InMemoryCertificateRepository();
    const files = parts.files ?? new InMemoryCertificateFileRepository();
    const counter = parts.counter ?? new InMemorySerialCounterRepository();
    const context = new TenantContext();
    const runAs: RunAs = (scope: ProbeScope, work) => context.run({ tenantId: scope.tenantId, unitId: scope.unitId }, work);
    const errors: string[] = [];
    const guard = async <T>(work: () => Promise<T>, fallback: T): Promise<T> => {
      try {
        return await work();
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error));
        return fallback;
      }
    };
    const planter = new Map<string, string>();
    let n = 0;
    const certificate: ProbeResource = {
      name: 'certificate',
      async plant(scope) {
        const id = `crt-${(n += 1)}`;
        await certificates.insert(scope.tenantId, row(scope.tenantId, id));
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => certificates.findCurrent(context.requireTenant(), `cu-${id}`), undefined),
      write: (id) => guard(async () => (await certificates.markRevoked(context.requireTenant(), id)) > 0, false),
      value: async (id) => (await certificates.findForRender(planter.get(id) ?? '', id))?.status,
    };
    const file: ProbeResource = {
      name: 'certificate_file',
      async plant(scope) {
        const id = `fil-${(n += 1)}`;
        await files.insertPending(scope.tenantId, { id, certificate_id: `cert-${id}`, kind: 'pdf' });
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => files.find(context.requireTenant(), `cert-${id}`, 'pdf'), undefined),
      write: (id) => guard(async () => (await files.markReady(context.requireTenant(), `cert-${id}`, 'pdf', { fileRef: 'probe-ref', checksum: 'b'.repeat(64) })) > 0, false),
      value: async (id) => (await files.find(planter.get(id) ?? '', `cert-${id}`, 'pdf'))?.state,
    };
    const last = new Map<string, number>();
    const serialCounter: ProbeResource = {
      name: 'serial_counter',
      async plant(scope) {
        const id = `ctr-${(n += 1)}`;
        last.set(scope.tenantId, await counter.next(scope.tenantId, YEAR));
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => (context.requireTenant() === planter.get(id) ? last.get(context.requireTenant()) : undefined), undefined),
      // The only change a caller can make is to ask for the next number: it must continue the caller's own sequence, never move the owner's.
      write: (id) => guard(async () => {
        const tenant = context.requireTenant();
        const expected = (last.get(tenant) ?? 0) + 1;
        const got = await counter.next(tenant, YEAR);
        last.set(tenant, got);
        return got !== expected && tenant !== planter.get(id);
      }, false),
      value: async (id) => String(last.get(planter.get(id) ?? '')),
    };
    return { runAs, resources: [certificate, file, serialCounter], errors, certificates, files, counter };
  }
}
