/**
 * @file    audit-chain-check.service.ts
 * @module  SchedulerJob
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/scheduler-job/src/services/audit-chain-check.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-09
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditChainCheck: run. Audit: tamper-evident entries. In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 */

import type { ChainReport } from '@libs/audit';

/** Which tenants to visit (the tenant resolver of PLT02-003 will provide it; a list is enough until then). */
export interface ChainTenantLister {
  listTenantIds(): Promise<string[]>;
}

/** Runs the work as one tenant (binds the tenant for the database), the way TenantContext does for a request. */
export interface ChainTenantRunner {
  forTenant<T>(tenantId: string, work: () => Promise<T>): Promise<T>;
}

/** What the job needs from AuditChainVerifier.verify. */
export interface ChainChecker {
  verify(tenantId: string): Promise<ChainReport>;
}

/** What the job needs from SecurityEventEmitter.emit (the alarm line carries the tenant only). */
export interface ChainAlarm {
  emit(kind: string, detail?: { tenant?: string }): void;
}

export interface ChainCheckReport {
  readonly tenants: number;
  /** How many entries were checked in all. */
  readonly checked: number;
  readonly broken: readonly { tenantId: string; entryId: string; reason: string }[];
  /** Tenants whose chain could not be checked at all. */
  readonly failed: number;
}

/**
 * AuditChainCheck: run. Audit: tamper-evident entries.
 * In plain words: Helps the platform keep this promise: Given the audit log, when a past entry is changed or removed, then the change is detected.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-09
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-09
 * @contract none
 * @ac       AC-US-PLT01-012-01
 * @dependencies none (framework only)
 */
export class AuditChainCheck {
  constructor(
    private readonly tenants: ChainTenantLister,
    private readonly runner: ChainTenantRunner,
    private readonly verifier: ChainChecker,
    private readonly alarm: ChainAlarm,
  ) {}

  /** Checks the audit chain of every tenant. A broken chain raises audit_chain_broken; a check that cannot run raises audit_chain_check_failed; the job goes on. */
  async run(): Promise<ChainCheckReport> {
    const ids = await this.tenants.listTenantIds();
    let checked = 0;
    let failed = 0;
    const broken: { tenantId: string; entryId: string; reason: string }[] = [];
    for (const tenantId of ids) {
      try {
        const report = await this.runner.forTenant(tenantId, () => this.verifier.verify(tenantId));
        if (report.ok) {
          checked += report.checked;
        } else {
          broken.push({ tenantId, entryId: report.entryId, reason: report.reason });
          this.raise('audit_chain_broken', tenantId);
        }
      } catch {
        failed += 1;
        this.raise('audit_chain_check_failed', tenantId);
      }
    }
    return { tenants: ids.length, checked, broken, failed };
  }

  private raise(kind: string, tenantId: string): void {
    try {
      this.alarm.emit(kind, { tenant: tenantId });
    } catch {
      /* a broken alarm channel must not stop the check of the other tenants */
    }
  }
}
