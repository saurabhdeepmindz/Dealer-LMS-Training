/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/tests/tenancy/new-tenant-isolation.probe.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-12
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind other
 */

import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';
import { TenancyProbe } from './tenancy-probe.js';

/** What the probe needs of the running system; the test supplies the real classes (BaseModel, FileStore, key service port) behind it. */
export interface NewTenantWorld {
  readonly runAs: RunAs;
  readonly resource: ProbeResource;
  /** Creates a tenant from the configuration (data only). */
  createTenant(config: Record<string, unknown>): Promise<{ tenantId: string }>;
  /** How many services are running now. */
  serviceCount(): Promise<number>;
  /** Stores one file for the tenant and returns the storage key. */
  storeFile(tenantId: string): Promise<string>;
  /** The name under which the tenant's secrets are kept (the path). */
  secretName(tenantId: string): string;
  /** KeyServicePort.getKey. */
  getKey(name: string): Promise<Buffer>;
}

export interface CreatedTenant {
  readonly tenantId: string;
  readonly servicesBefore: number;
  readonly servicesAfter: number;
}

const ID = /^[A-Za-z0-9_-]{1,64}$/;
const plain = (v: unknown): boolean =>
  v === null || ['string', 'number', 'boolean'].includes(typeof v) || (Array.isArray(v) && v.every(plain)) ||
  (typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && Object.values(v as object).every(plain));
const need = (id: string): void => {
  if (typeof id !== 'string' || !ID.test(id)) throw new Error('NewTenantIsolationProbe: the tenant id is not usable');
};

/**
 * Class RTM: ST-PLT02-003-BE-12 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class NewTenantIsolationProbe
 * @owasp A01 AC-SEC-PLT02-X-14
 * Control (A01): The tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request [Reuse BaseModel, TenancyProbe, KeyServicePort (LLD-EPIC-PLT-01)]
 * In plain words: Part of the story.
 * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); BaseModel.forTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class NewTenantIsolationProbe {
  private readonly probe: TenancyProbe;

  constructor(private readonly world: NewTenantWorld) {
    this.probe = new TenancyProbe(world.runAs);
  }

  /** Creates the tenant from the configuration alone (data only, no code) and counts the running services before and after. */
  async createByConfig(config: Record<string, unknown>): Promise<CreatedTenant> {
    if (!plain(config) || config === null || typeof config !== 'object') throw new Error('NewTenantIsolationProbe: the configuration must be data only');
    if (typeof config.code !== 'string' || config.code.trim() === '') throw new Error('NewTenantIsolationProbe: the configuration needs a code');
    const servicesBefore = await this.world.serviceCount();
    const { tenantId } = await this.world.createTenant(config);
    need(tenantId);
    return { tenantId, servicesBefore, servicesAfter: await this.world.serviceCount() };
  }

  /** The new tenant and the first tenant must not read or change each other's records (both ways); a leak is named. */
  async assertSeparateData(existing: ProbeScope, created: ProbeScope): Promise<void> {
    const resources = [this.world.resource];
    const findings = [
      ...(await this.probe.crossTenantRead(resources, existing, created)),
      ...(await this.probe.crossTenantRead(resources, created, existing)),
      ...(await this.probe.crossTenantWrite(resources, existing, created)),
    ];
    TenancyProbe.assertNone(findings);
  }

  /** A file stored for the tenant lands under the tenant's own prefix. */
  async assertOwnFilePrefix(tenantId: string): Promise<void> {
    need(tenantId);
    const key = await this.world.storeFile(tenantId);
    if (typeof key !== 'string' || !key.startsWith(`${tenantId}/`)) throw new Error('NewTenantIsolationProbe: the file is not under the tenant\'s own prefix');
  }

  /** Each tenant has its own secret path and its own key: the paths differ, carry the tenant id, and the keys are not the same. */
  async assertOwnSecrets(tenantId: string, otherTenantId: string): Promise<void> {
    need(tenantId);
    need(otherTenantId);
    const own = this.world.secretName(tenantId);
    const other = this.world.secretName(otherTenantId);
    if (own === other || !own.includes(tenantId) || own.includes(otherTenantId)) throw new Error('NewTenantIsolationProbe: the tenant does not have its own secret path');
    const [a, b] = [await this.world.getKey(own), await this.world.getKey(other)];
    if (a.equals(b)) throw new Error('NewTenantIsolationProbe: the secret is shared with another tenant');
  }

  /** Creating the tenant started no new service: the count before and after is the same. */
  async assertSameServiceCount(created: CreatedTenant): Promise<void> {
    if (created?.servicesBefore !== created?.servicesAfter) throw new Error('NewTenantIsolationProbe: the number of running services changed');
  }
}
