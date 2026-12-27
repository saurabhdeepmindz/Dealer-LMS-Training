/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/scheduler-job/src/services/customer-idle-sweep.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-003-BE-06
 * @story US-CUS02-003
 * @contract none (timed job, every 15 minutes)
 * @slice 3  @action new  @kind service
 */
import type { IdleSessionPolicy, SessionRepository } from '@libs/identity';

/** Which tenants to visit (the tenant resolver of PLT02-003 will provide it; a list is enough until then). */
export interface IdleTenantLister {
  listTenantIds(): Promise<string[]>;
}

/** Runs the work as one tenant (binds the tenant for the database), the way TenantContext does for a request. */
export interface IdleTenantRunner {
  forTenant<T>(tenantId: string, work: () => Promise<T>): Promise<T>;
}

/** What the sweep needs of SessionEnd.end, the one shared way to end a session. */
export interface IdleSessionEnder {
  end(target: { tenantId: string; familyId: string }, reason: 'idle-timeout'): Promise<unknown>;
}

export interface IdleSweepDeps {
  readonly tenants: IdleTenantLister;
  readonly runner: IdleTenantRunner;
  readonly policy: Pick<IdleSessionPolicy, 'limitFor'>;
  readonly sessions: Pick<SessionRepository, 'listIdleBefore' | 'findById'>;
  readonly ender: IdleSessionEnder;
  /** TransactionHelper.run: the re-read and the end are one unit of work. */
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly now: () => number;
  readonly batchSize: number;
  readonly onError?: (error: unknown) => void;
}

export interface IdleSweepReport {
  readonly tenants: number;
  readonly ended: number;
  readonly failed: number;
}

/**
 * Class RTM: ST-CUS02-003-BE-06 | US-CUS02-003 | none (timed job, every 15 minutes) | criteria AC-SEC-CUS-21-02
 * @class CustomerIdleSweep
 * @owasp A07 AC-SEC-CUS-21-02
 * Control (A07): An idle time-out revokes the session, removes it from the active list and writes an audit entry [Reuse SessionEnd.end (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform ends a quiet session on its own. `run` (every 15 minutes, the interval is CustomerSessionConfig.sweepSeconds
 * and is set by the scheduler) visits each tenant, takes the longest idle limit of the tenant (kiosk or phone, so a phone is never ended early; the guard decides the
 * exact limit of a request), lists the active sessions quiet since before it, and for each family, inside one transaction, re-reads the last activity (a later
 * request wins over the sweep) and ends it through SessionEnd.end with the reason idle-timeout: revoked, off the active list, audit entry written. One failure is
 * counted and reported and never stops the others.
 * @dependencies IdleSessionPolicy.limitFor (ST-CUS02-003-BE-04); SessionRepository.listIdleBefore (ST-CUS02-003-BE-05); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerIdleSweep {
  constructor(private readonly deps: IdleSweepDeps) {
    if (!Number.isInteger(deps?.batchSize) || deps.batchSize < 1) throw new Error('CustomerIdleSweep: the batch size must be a whole number from 1');
  }

  /**
   * @story US-CUS02-003  @contract none (timed job, every 15 minutes)  @subtask ST-CUS02-003-BE-06
   * In plain words: end every quiet session, tenant by tenant, and report how many were ended and how many failed.
   * @dependencies IdleSessionPolicy.limitFor (ST-CUS02-003-BE-04); SessionRepository.listIdleBefore (ST-CUS02-003-BE-05); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06)
   */
  async run(): Promise<IdleSweepReport> {
    const ids = await this.deps.tenants.listTenantIds();
    let ended = 0;
    let failed = 0;
    for (const tenantId of ids) {
      try {
        const result = await this.deps.runner.forTenant(tenantId, () => this.sweepTenant(tenantId));
        ended += result.ended;
        failed += result.failed;
      } catch (error) {
        failed += 1;
        this.report(error);
      }
    }
    return { tenants: ids.length, ended, failed };
  }

  private async sweepTenant(tenantId: string): Promise<{ ended: number; failed: number }> {
    const limit = Math.max(await this.deps.policy.limitFor(tenantId, 'kiosk'), await this.deps.policy.limitFor(tenantId, 'phone'));
    const cutoff = new Date(this.deps.now() - limit * 1000).toISOString();
    const done = new Set<string>();
    let ended = 0;
    let failed = 0;
    for (;;) {
      const found = await this.deps.sessions.listIdleBefore(tenantId, cutoff, this.deps.batchSize + done.size);
      const families = [...new Set(found.filter((s) => !done.has(s.family_id)).map((s) => s.family_id))];
      if (families.length === 0) return { ended, failed };
      for (const familyId of families) {
        done.add(familyId);
        try {
          if (await this.endIfStillQuiet(tenantId, familyId, found.filter((s) => s.family_id === familyId).map((s) => s.id), cutoff)) ended += 1;
        } catch (error) {
          failed += 1;
          this.report(error);
        }
      }
    }
  }

  private async endIfStillQuiet(tenantId: string, familyId: string, ids: string[], cutoff: string): Promise<boolean> {
    return this.deps.transaction.run(async () => {
      for (const id of ids) {
        const again = await this.deps.sessions.findById(tenantId, id);
        if (again && again.isActive() && Date.parse(again.last_seen_at) >= Date.parse(cutoff)) return false;
      }
      await this.deps.ender.end({ tenantId, familyId }, 'idle-timeout');
      return true;
    });
  }

  private report(error: unknown): void {
    try {
      this.deps.onError?.(error);
    } catch {
      /* reporting must not stop the job */
    }
  }
}
