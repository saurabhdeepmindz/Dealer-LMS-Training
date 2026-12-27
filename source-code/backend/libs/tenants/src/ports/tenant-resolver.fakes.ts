/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-09
 * @story US-PLT02-003
 * @contract none (platform)
 * @slice 3  @action new  @kind fake
 */

import { isResolvedTenant } from './tenant-resolver.port.js';
import type { ResolvedTenant, TenantResolverPort, TenantStatus } from './tenant-resolver.port.js';

/** What a test puts into the stand-in for one tenant. */
export interface SeededTenant {
  readonly tenantId: string;
  readonly code: string;
  readonly status: TenantStatus;
  readonly hosts?: readonly string[];
  readonly keyIds?: readonly string[];
}

const plainHost = (host: unknown): string | null => {
  if (typeof host !== 'string') return null;
  const h = host.trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '');
  return h === '' ? null : h;
};

/**
 * Class RTM: ST-PLT02-003-BE-09 | US-PLT02-003 | none (platform) | criteria none of its own (platform controls apply)
 * @class InMemoryTenantResolver
 * In plain words: A stand-in for the port, used by tests until the owner epic gives the real class. Others use it: Stand-in for the tests of every epic that has a public route.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryTenantResolver implements TenantResolverPort {
  private readonly tenants = new Map<string, ResolvedTenant>();
  private readonly byHost = new Map<string, string>();
  private readonly byCode = new Map<string, string>();
  private readonly byKeyId = new Map<string, string>();
  private failures = 0;

  /** Fills the stand-in for one tenant (a second seed of the same tenant id replaces it). */
  seed(tenant: SeededTenant): void {
    const row: ResolvedTenant = { tenantId: tenant?.tenantId, code: tenant?.code, status: tenant?.status };
    if (!isResolvedTenant(row)) throw new Error('InMemoryTenantResolver.seed: the tenant is not valid');
    this.tenants.set(row.tenantId, row);
    this.byCode.set(row.code, row.tenantId);
    for (const h of tenant.hosts ?? []) this.byHost.set(plainHost(h) ?? '', row.tenantId);
    for (const k of tenant.keyIds ?? []) this.byKeyId.set(k, row.tenantId);
  }

  /** The next call (of any of the four) fails once. */
  failNext(): void {
    this.failures += 1;
  }

  async resolveFromHost(host: string): Promise<ResolvedTenant | null> {
    this.maybeFail();
    const h = plainHost(host);
    return h === null ? null : this.copy(this.byHost.get(h));
  }

  async resolveFromCode(code: string): Promise<ResolvedTenant | null> {
    this.maybeFail();
    return typeof code === 'string' ? this.copy(this.byCode.get(code.trim())) : null;
  }

  async resolveFromKeyId(keyId: string): Promise<ResolvedTenant | null> {
    this.maybeFail();
    return typeof keyId === 'string' ? this.copy(this.byKeyId.get(keyId.trim())) : null;
  }

  async statusOf(tenantId: string): Promise<TenantStatus | null> {
    this.maybeFail();
    return this.tenants.get(tenantId)?.status ?? null;
  }

  private copy(id: string | undefined): ResolvedTenant | null {
    const row = id === undefined ? undefined : this.tenants.get(id);
    return row ? { ...row } : null;
  }

  private maybeFail(): void {
    if (this.failures > 0) {
      this.failures -= 1;
      throw new Error('InMemoryTenantResolver: the call failed (told to)');
    }
  }
}
