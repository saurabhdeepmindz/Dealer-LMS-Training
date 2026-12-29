/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/progress-retention.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-006-BE-01
 * @story US-CUS02-006
 * @contract none (timed job)
 * @slice 6  @action new  @kind service
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */
import { TenantContext } from '@libs/database';
import { RetentionFailedException } from '@libs/learning';
import type { ProgressRepository, RetentionPolicy } from '@libs/learning';

/** Which tenants to visit (the tenant resolver of PLT02-003 will provide it; a list is enough until then). */
export interface RetentionTenantLister {
  listTenantIds(): Promise<string[]>;
}

/** Runs the work as one tenant (binds the tenant for the database), the way TenantContext does for a request. */
export interface RetentionTenantRunner {
  forTenant<T>(tenantId: string, work: () => Promise<T>): Promise<T>;
}

/** What the job needs of AuditWriter.record: one entry with who (the system), what, when (the writer stamps it) and the result. */
export interface RetentionAuditSink {
  record(entry: { kind: 'action'; actorId: string; tenantId: string; what: string; result: 'applied' | 'failure' }): Promise<unknown>;
}

export interface RetentionDeps {
  readonly tenants: RetentionTenantLister;
  readonly runner: RetentionTenantRunner;
  readonly policy: Pick<RetentionPolicy, 'cutoffFor'>;
  readonly progress: Pick<ProgressRepository, 'deleteOlderThan'>;
  /** TransactionHelper.run: each batch is one unit of work. */
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly audit: RetentionAuditSink;
  readonly batchSize: number;
  /** Gives the tenant to the failure entry, written outside `runner`; TenantContext by default. */
  readonly tenant?: Pick<TenantContext, 'run'>;
  /** Where a failure is reported (the platform log, masked); a failure here never stops the job. */
  readonly onError?: (error: unknown) => void;
}

export interface RetentionReport {
  readonly tenants: number;
  readonly removed: number;
  readonly failed: number;
}

/**
 * Class RTM: ST-CUS02-006-BE-01 | US-CUS02-006 | none (timed job) | criteria AC-SEC-CUS-02-X-06
 * @class ProgressRetentionJob
 * @owasp A09 AC-SEC-CUS-02-X-06
 * Control (A09): Retention removal of progress writes an audit entry with what, when and result [Reuse AuditWriter.record (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform removes progress after the tenant's retention period. `run` visits each tenant; RetentionPolicy.cutoffFor gives
 * the tenant's cut-off (none set: nothing is done and nothing is written); inside the tenant the job removes the rows saved before it in batches, one transaction per
 * batch, until a batch is not full; then it writes one audit entry for the tenant and the run (what, when, result). A failed batch is undone, reported (masked) as
 * RetentionFailedException for that tenant only and audited as a failure; the other tenants still run. A customer who signs in afterwards sees a fresh start. It holds
 * no person data and reads none.
 * @dependencies RetentionPolicy.cutoffFor (ST-CUS02-006-BE-02); TenantSettingsPort.retentionDays (ST-CUS01-001-BE-10); ProgressRepository.deleteOlderThan (ST-CUS02-004-BE-05); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); RetentionFailedException (ST-CUS02-006-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgressRetentionJob {
  constructor(private readonly deps: RetentionDeps) {
    if (!Number.isInteger(deps?.batchSize) || deps.batchSize < 1) throw new Error('ProgressRetentionJob: the batch size must be a whole number from 1');
  }

  /**
   * @story US-CUS02-006  @contract none (timed job)  @subtask ST-CUS02-006-BE-01
   * In plain words: remove old progress tenant by tenant, write the audit entry of each, and report how many rows went and how many tenants failed.
   * @dependencies RetentionPolicy.cutoffFor (ST-CUS02-006-BE-02); ProgressRepository.deleteOlderThan (ST-CUS02-004-BE-05); AuditWriter.record (ST-PLT01-012-BE-01)
   */
  async run(): Promise<RetentionReport> {
    const ids = await this.deps.tenants.listTenantIds();
    let removed = 0;
    let failed = 0;
    for (const tenantId of ids) {
      try {
        removed += await this.deps.runner.forTenant(tenantId, () => this.forTenant(tenantId));
      } catch (cause) {
        failed += 1;
        this.report(cause instanceof RetentionFailedException ? cause : new RetentionFailedException(cause));
        await this.auditFailure(tenantId);
      }
    }
    return { tenants: ids.length, removed, failed };
  }

  private async forTenant(tenantId: string): Promise<number> {
    const cutoff = await this.deps.policy.cutoffFor(tenantId);
    if (cutoff === undefined) return 0;
    let removed = 0;
    for (;;) {
      const n = await this.deps.transaction.run(() => this.deps.progress.deleteOlderThan(tenantId, cutoff, this.deps.batchSize));
      removed += n;
      if (n < this.deps.batchSize) break;
    }
    await this.deps.audit.record({ kind: 'action', actorId: 'system', tenantId, what: `progress retention: removed ${removed} rows saved before ${cutoff}`, result: 'applied' });
    return removed;
  }

  private async auditFailure(tenantId: string): Promise<void> {
    try {
      const tenant = this.deps.tenant ?? new TenantContext();
      await tenant.run({ tenantId }, () => this.deps.audit.record({ kind: 'action', actorId: 'system', tenantId, what: 'progress retention failed', result: 'failure' }));
    } catch (cause) {
      this.report(new RetentionFailedException(cause));
    }
  }

  private report(error: unknown): void {
    try {
      this.deps.onError?.(error);
    } catch {
      /* reporting must not stop the job */
    }
  }
}
