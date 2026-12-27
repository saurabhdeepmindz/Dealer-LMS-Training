/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/tenants/src/ports/tenant-resolver.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-07
 * @story US-PLT02-003
 * @contract none (platform)
 * @slice 3  @action new  @kind port
 */

export const TENANT_STATUSES = ['created', 'configured', 'open', 'suspended', 'offboarded'] as const;
export type TenantStatus = (typeof TENANT_STATUSES)[number];

/** A tenant found from a request. It holds ids and a status only; no name or contact. */
export interface ResolvedTenant {
  readonly tenantId: string;
  readonly code: string;
  readonly status: TenantStatus;
}

export const isTenantStatus = (v: unknown): v is TenantStatus => typeof v === 'string' && (TENANT_STATUSES as readonly string[]).includes(v);

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** True when the value has the shape the port promises (used by the contract checks of the stand-in and the service). */
export function isResolvedTenant(value: unknown): value is ResolvedTenant {
  const v = value as Record<string, unknown> | null;
  return typeof v === 'object' && v !== null && !Array.isArray(v) && text(v.tenantId) && text(v.code) && isTenantStatus(v.status);
}

/**
 * Class RTM: ST-PLT02-003-BE-07 | US-PLT02-003 | none (platform) | criteria none of its own (platform controls apply)
 * @class TenantResolverPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Answers open point P-9 of LLD-EPIC-PLT-01: TenantContextInterceptor calls resolveFromHost on a public route; a signed callback route calls resolveFromKeyId. Epics never call it directly.
 * @dependencies TenantContextInterceptor (LLD-EPIC-PLT-01, ST-PLT01-001-BE-08)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantResolverPort {
  /** The tenant for a host name (the public routes use this, host name first). Null when the host is unknown. */
  resolveFromHost(host: string): Promise<ResolvedTenant | null>;

  /** The tenant for the tenant code in a link (such as a QR link). Null when the code is unknown. */
  resolveFromCode(code: string): Promise<ResolvedTenant | null>;

  /** The tenant for the key id of a signed call (a signed callback route). Null when the key id is unknown. */
  resolveFromKeyId(keyId: string): Promise<ResolvedTenant | null>;

  /** The status of a tenant, or null when there is no such tenant. */
  statusOf(tenantId: string): Promise<TenantStatus | null>;
}
