/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/services/tenant-resolver.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-08
 * @story US-PLT02-003
 * @contract none (platform)
 * @slice 3  @action new  @kind other
 */

import { PLATFORM_TENANT_ID } from '@libs/database';
import { isResolvedTenant } from '../ports/tenant-resolver.port.js';
import type { ResolvedTenant, TenantResolverPort, TenantStatus } from '../ports/tenant-resolver.port.js';

/** What the service needs from the cache (CachePort fits it). */
export interface ResolverCache {
  get(key: string): Promise<string | null>;
  setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean>;
}

/** The short time an answer is kept comes from the settings; none is written here. */
export interface ResolverOptions {
  readonly cacheSeconds: number;
}

const HOST = /^[a-z0-9]([a-z0-9.-]{0,251}[a-z0-9])?$/;
const CODE = /^[A-Za-z0-9-]{1,63}$/;
const KEY_ID = /^[A-Za-z0-9._:-]{1,128}$/;
const TENANT_ID = /^[A-Za-z0-9-]{1,64}$/;

const plainHost = (v: unknown): string | null => {
  if (typeof v !== 'string') return null;
  const h = v.trim().toLowerCase().replace(/:\d{1,5}$/, '').replace(/\.$/, '');
  return h.length <= 253 && HOST.test(h) ? h : null;
};

/**
 * Class RTM: ST-PLT02-003-BE-08 | US-PLT02-003 | none (platform) | criteria none of its own (platform controls apply)
 * @class TenantResolverService
 * In plain words: Part of the story.
 * @dependencies CachePort.get (LLD-EPIC-PLT-01, ST-PLT01-007-BE-05); tenant record reader of the tenants epic (other epic or framework)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantResolverService implements TenantResolverPort {
  constructor(
    private readonly source: TenantResolverPort,
    private readonly cache: ResolverCache,
    private readonly options: () => ResolverOptions,
  ) {}

  /** The tenant of a host name: the cache first, then the tenant record; an unknown host gives null (the route answers the standard 404). */
  resolveFromHost(host: string): Promise<ResolvedTenant | null> {
    const h = plainHost(host);
    return h === null ? this.none() : this.lookup(`tenant:host:${h}`, () => this.source.resolveFromHost(h));
  }

  /** The tenant of the code in a link (such as a QR link). */
  resolveFromCode(code: string): Promise<ResolvedTenant | null> {
    return typeof code === 'string' && CODE.test(code) ? this.lookup(`tenant:code:${code}`, () => this.source.resolveFromCode(code)) : this.none();
  }

  /** The tenant of the key id of a signed call. */
  resolveFromKeyId(keyId: string): Promise<ResolvedTenant | null> {
    return typeof keyId === 'string' && KEY_ID.test(keyId) ? this.lookup(`tenant:key:${keyId}`, () => this.source.resolveFromKeyId(keyId)) : this.none();
  }

  /** The status of a tenant, read fresh from the record every time (never cached: a suspended tenant is refused at once). */
  async statusOf(tenantId: string): Promise<TenantStatus | null> {
    return typeof tenantId === 'string' && tenantId !== PLATFORM_TENANT_ID && TENANT_ID.test(tenantId) ? this.source.statusOf(tenantId) : null;
  }

  private none(): Promise<null> {
    this.ttl();
    return Promise.resolve(null);
  }

  private ttl(): number {
    const s = this.options()?.cacheSeconds;
    if (!Number.isInteger(s) || s < 1) throw new Error('TenantResolverService: the options are not valid');
    return s;
  }

  private async lookup(key: string, load: () => Promise<ResolvedTenant | null>): Promise<ResolvedTenant | null> {
    const ttl = this.ttl();
    const cached = await this.fromCache(key);
    if (cached) return cached;
    const found = await load();
    if (!found || !isResolvedTenant(found) || found.tenantId === PLATFORM_TENANT_ID) return null;
    await this.cache.setIfAbsent(key, JSON.stringify(found), ttl).catch(() => false);
    return found;
  }

  private async fromCache(key: string): Promise<ResolvedTenant | null> {
    try {
      const raw = await this.cache.get(key);
      const value: unknown = raw === null ? null : JSON.parse(raw);
      return isResolvedTenant(value) && value.tenantId !== PLATFORM_TENANT_ID ? { tenantId: value.tenantId, code: value.code, status: value.status } : null;
    } catch {
      return null;
    }
  }
}
