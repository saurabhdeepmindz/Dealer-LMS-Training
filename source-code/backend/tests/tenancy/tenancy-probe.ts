/**
 * @file    tenancy-probe.ts
 * @module  Tests
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/tenancy/tenancy-probe.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-18
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TenancyProbe: crossTenantRead, crossTenantWrite. Guarded request: who may do what, and one tenant never sees another. In plain words: Add each new tenant-owned resource to the probe list.
 */

/** Who a call is made as. */
export interface ProbeScope {
  readonly tenantId: string;
  readonly unitId: string;
}

/** Runs the work as the given tenant and unit (TenantContext.run in the real tests). */
export type RunAs = <T>(scope: ProbeScope, work: () => Promise<T>) => Promise<T>;

/** One tenant-owned resource that the probe attacks. Each new resource is added to the probe list. */
export interface ProbeResource {
  readonly name: string;
  /** Makes a record for the scope (as the scope's own caller) and returns its id. */
  plant(scope: ProbeScope): Promise<string>;
  /** The record by id for the current caller, or undefined when it is not visible. */
  read(id: string): Promise<unknown | undefined>;
  /** Tries to change the record by id for the current caller; true when something was changed. */
  write(id: string): Promise<boolean>;
  /** The value held now, read without any scope (what the table really holds). */
  value(id: string): Promise<string | undefined>;
}

export interface ProbeFinding {
  readonly resource: string;
  readonly probe: 'owner-cannot-read' | 'other-tenant-read' | 'other-unit-read' | 'other-tenant-write' | 'other-unit-write';
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * TenancyProbe: crossTenantRead, crossTenantWrite. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Add each new tenant-owned resource to the probe list.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-18
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-18
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @dependencies none (framework only)
 */
export class TenancyProbe {
  /** `unitProbes: false` skips the other-unit probes, for tables that belong to the tenant as a whole (customers, registrations, consent). */
  constructor(private readonly runAs: RunAs, private readonly options: { readonly unitProbes?: boolean } = {}) {}

  /** For each resource: another tenant and another unit of the same tenant must not get the record by its id. Returns what leaked. */
  async crossTenantRead(resources: readonly ProbeResource[], owner: ProbeScope, otherTenant: ProbeScope): Promise<ProbeFinding[]> {
    this.check(resources, owner, otherTenant);
    const findings: ProbeFinding[] = [];
    for (const r of resources) {
      const id = await this.runAs(owner, () => r.plant(owner));
      if ((await this.runAs(owner, () => r.read(id))) === undefined) findings.push({ resource: r.name, probe: 'owner-cannot-read' });
      if ((await this.runAs(otherTenant, () => r.read(id))) !== undefined) findings.push({ resource: r.name, probe: 'other-tenant-read' });
      if (this.options.unitProbes !== false && (await this.runAs({ ...owner, unitId: `${owner.unitId}-other` }, () => r.read(id))) !== undefined) findings.push({ resource: r.name, probe: 'other-unit-read' });
    }
    return findings;
  }

  /** For each resource: another tenant and another unit must not change the record, and the value held must stay as it was. */
  async crossTenantWrite(resources: readonly ProbeResource[], owner: ProbeScope, otherTenant: ProbeScope): Promise<ProbeFinding[]> {
    this.check(resources, owner, otherTenant);
    const findings: ProbeFinding[] = [];
    for (const r of resources) {
      const id = await this.runAs(owner, () => r.plant(owner));
      const before = await r.value(id);
      const changedByTenant = await this.runAs(otherTenant, () => r.write(id));
      if (changedByTenant || (await r.value(id)) !== before) findings.push({ resource: r.name, probe: 'other-tenant-write' });
      if (this.options.unitProbes === false) continue;
      const id2 = await this.runAs(owner, () => r.plant(owner));
      const before2 = await r.value(id2);
      const changedByUnit = await this.runAs({ ...owner, unitId: `${owner.unitId}-other` }, () => r.write(id2));
      if (changedByUnit || (await r.value(id2)) !== before2) findings.push({ resource: r.name, probe: 'other-unit-write' });
    }
    return findings;
  }

  /** Throws with the name of every leaking resource; silent when there is none. */
  static assertNone(findings: readonly ProbeFinding[]): void {
    if (findings.length > 0) throw new Error(`Tenancy probe: ${findings.map((f) => `${f.resource} (${f.probe})`).join('; ')}`);
  }

  private check(resources: readonly ProbeResource[], owner: ProbeScope, other: ProbeScope): void {
    if (!Array.isArray(resources) || resources.length === 0) throw new Error('TenancyProbe: give at least one resource');
    if (!text(owner?.tenantId) || !text(owner.unitId) || !text(other?.tenantId) || !text(other.unitId)) throw new Error('TenancyProbe: each caller needs a tenant and a unit');
    if (owner.tenantId === other.tenantId) throw new Error('TenancyProbe: the other caller must be of a different tenant');
  }
}

/** The tenant-owned tables of EPIC-CUS-01 that the probe walks (their resources are in customer-tables.probe.ts). */
export const CUSTOMER_PROBE_TABLES: readonly string[] = Object.freeze(['registration', 'customer', 'one_time_code', 'consent_notice', 'consent_record']);

/** The tenant-owned tables of EPIC-CUS-02 that the probe walks (their resources are in progress-table.probe.ts). */
export const LEARNING_PROBE_TABLES: readonly string[] = Object.freeze(['progress']);

/** The tenant-owned tables of EPIC-CUS-07 that the probe walks (their resources are in certificate.tenancy.ts). */
export const CERTIFICATE_PROBE_TABLES: readonly string[] = Object.freeze(['certificate', 'certificate_file', 'serial_counter']);

/** The tenant-owned tables of EPIC-CUS-06 that the probe walks (their resources are in assessment.tenancy.ts). */
export const ASSESSMENT_PROBE_TABLES: readonly string[] = Object.freeze(['quiz_attempt', 'quiz_answer', 'quiz_attempt_lesson']);

/** The resources of the programme route (API-PRG-01) that the probe walks: the programme and the module switches of the tenant. */
export const PROGRAMME_PROBE_RESOURCES: readonly string[] = Object.freeze(['programme', 'programme_modules']);
