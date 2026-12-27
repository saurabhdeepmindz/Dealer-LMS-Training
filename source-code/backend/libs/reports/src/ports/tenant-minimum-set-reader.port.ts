/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/ports/tenant-minimum-set-reader.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-04
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind port
 */

export type TenantEnvironment = 'shared' | 'own';

/** What the tenants library knows about one tenant that the readiness check needs. The owner epic gives the real reader later. */
export interface TenantFacts {
  readonly tenantId: string;
  readonly environment: TenantEnvironment;
  readonly languages: number;
  readonly branding: boolean;
  readonly publishedLessons: number;
  readonly dealers: number;
  readonly tenantAdministrators: number;
  readonly runningServices: number;
}

const COUNTS = ['languages', 'publishedLessons', 'dealers', 'tenantAdministrators', 'runningServices'] as const;

/** True when the value has the shape the port promises (the contract check of TBD-PLT02-02). */
export function isTenantFacts(value: unknown): value is TenantFacts {
  const v = value as Record<string, unknown> | null;
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  if (typeof v.tenantId !== 'string' || v.tenantId.trim() === '' || (v.environment !== 'shared' && v.environment !== 'own') || typeof v.branding !== 'boolean') return false;
  return COUNTS.every((k) => typeof v[k] === 'number' && Number.isInteger(v[k]) && (v[k] as number) >= 0);
}

/**
 * Class RTM: ST-PLT02-003-BE-04 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantMinimumSetReaderPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the tenants library (facts about settings, dealers, content and the first administrator).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TenantMinimumSetReaderPort {
  /** The facts of the tenant, or null when there is no such tenant. Read only. */
  read(tenantId: string): Promise<TenantFacts | null>;
}
