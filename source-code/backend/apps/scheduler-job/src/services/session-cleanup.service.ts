/**
 * @file    session-cleanup.service.ts
 * @module  SchedulerJob
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/scheduler-job/src/services/session-cleanup.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-09
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionCleanup: run. Sessions: token, expiry, rotation, one way to end. In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 */

import type { Session, SessionLimits, SessionRepository } from '@libs/identity';

/** Which tenants to visit (the tenant resolver of PLT02-003 will provide it; a list is enough until then). */
export interface TenantLister {
  listTenantIds(): Promise<string[]>;
}

/** Runs the work as one tenant (binds the tenant for the database), the way TenantContext does for a request. */
export interface TenantRunner {
  forTenant<T>(tenantId: string, work: () => Promise<T>): Promise<T>;
}

/** The one shared end function (SessionEnd.end). */
export interface CleanupEnder {
  end(target: { tenantId: string; familyId: string }, reason: 'idle-timeout' | 'absolute-timeout'): Promise<unknown>;
}

export interface CleanupOptions {
  readonly batchSize: number;
  /** Removal of sessions that ended longer ago than `keepSeconds` (30 days in the HLD). Left out: nothing is removed. */
  readonly removal?: { readonly sessions: Pick<SessionRepository, 'deleteEndedBefore'>; readonly keepSeconds: number };
  /** Called with an error that did not stop the job; never put its text in a log with a personal value. */
  readonly onError?: (error: unknown) => void;
}

export interface CleanupReport {
  readonly tenants: number;
  readonly ended: number;
  readonly failed: number;
  /** Old ended sessions removed; present when removal is set. */
  readonly removed?: number;
}

/**
 * SessionCleanup: run. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-09
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-09
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @ac       AC-US-PLT01-010-04
 * @dependencies none (framework only)
 */
export class SessionCleanup {
  constructor(
    private readonly sessions: Pick<SessionRepository, 'listExpired'>,
    private readonly tenants: TenantLister,
    private readonly ender: CleanupEnder,
    private readonly runner: TenantRunner,
    private readonly now: () => number,
    private readonly limits: SessionLimits,
    private readonly options: CleanupOptions,
  ) {
    if (!Number.isInteger(options?.batchSize) || options.batchSize < 1) throw new Error('SessionCleanup: the batch size must be a whole number from 1');
  }

  /** Ends every idle or old session, tenant by tenant, only through the shared end function. A failure is counted and reported; the job goes on. */
  async run(): Promise<CleanupReport> {
    const ids = await this.tenants.listTenantIds();
    let ended = 0;
    let failed = 0;
    for (const tenantId of ids) {
      try {
        const result = await this.runner.forTenant(tenantId, () => this.cleanTenant(tenantId));
        ended += result.ended;
        failed += result.failed;
      } catch (error) {
        failed += 1;
        this.report(error);
      }
    }
    const { removal } = this.options;
    if (!removal) return { tenants: ids.length, ended, failed };
    let removed = 0;
    try {
      removed = await removal.sessions.deleteEndedBefore(new Date(this.now() - removal.keepSeconds * 1000));
    } catch (error) {
      failed += 1;
      this.report(error);
    }
    return { tenants: ids.length, ended, failed, removed };
  }

  private async cleanTenant(tenantId: string): Promise<{ ended: number; failed: number }> {
    const nowMs = this.now();
    const idleCutoff = new Date(nowMs - this.limits.idleSeconds * 1000).toISOString();
    const now = new Date(nowMs).toISOString();
    const skipped = new Set<string>();
    let ended = 0;
    let failed = 0;
    for (;;) {
      const batch = (await this.sessions.listExpired(tenantId, idleCutoff, now, this.options.batchSize + skipped.size)).filter((s) => !skipped.has(s.family_id));
      if (batch.length === 0) return { ended, failed };
      for (const family of this.families(batch, nowMs)) {
        try {
          await this.ender.end({ tenantId, familyId: family.familyId }, family.reason);
          ended += 1;
        } catch (error) {
          failed += 1;
          skipped.add(family.familyId);
          this.report(error);
        }
      }
    }
  }

  private families(batch: Session[], nowMs: number): { familyId: string; reason: 'idle-timeout' | 'absolute-timeout' }[] {
    const seen = new Map<string, 'idle-timeout' | 'absolute-timeout'>();
    for (const s of batch) {
      if (!seen.has(s.family_id)) seen.set(s.family_id, s.expiryReason(nowMs, this.limits) === 'absolute' ? 'absolute-timeout' : 'idle-timeout');
    }
    return [...seen].map(([familyId, reason]) => ({ familyId, reason }));
  }

  private report(error: unknown): void {
    try {
      this.options.onError?.(error);
    } catch {
      /* reporting must not stop the job */
    }
  }
}
