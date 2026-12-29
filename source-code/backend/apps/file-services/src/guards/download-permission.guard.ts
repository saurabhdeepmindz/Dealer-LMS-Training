/**
 * @file    download-permission.guard.ts
 * @module  FileServices
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/apps/file-services/src/guards/download-permission.guard.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-08
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * DownloadPermissionGuard: canActivate. Files: checked by content, kept safe, changes detected. In plain words: Put on the download route of the files epic.
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */

import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { AccessDeniedException } from '@libs/security';
import type { CallerIdentity, FailClosedRunner } from '@libs/security';

/** The permission check of the epic that owns the file: may this caller download this file? */
export interface FileAccessChecker {
  canDownload(caller: CallerIdentity, fileId: string): Promise<boolean>;
}

/** What the guard needs from AuditWriter.recordRefusal. */
export interface DownloadRefusalRecorder {
  recordRefusal(event: { what: string; actorId?: string; tenantId?: string; unitId?: string }): Promise<unknown>;
}

interface DownloadRequest {
  caller?: Partial<CallerIdentity>;
  params?: Record<string, unknown>;
}

const WORD = /^[A-Za-z0-9_-]{1,64}$/;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * DownloadPermissionGuard: canActivate. Files: checked by content, kept safe, changes detected.
 * In plain words: Put on the download route of the files epic.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-08
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-08
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @dependencies none (framework only)
 */
export class DownloadPermissionGuard implements CanActivate {
  constructor(
    private readonly access: FileAccessChecker,
    private readonly runner: FailClosedRunner,
    private readonly audit: DownloadRefusalRecorder,
    /** Gives the tenant and unit to the repositories (guards run before any interceptor). Stateless, so it is given by default. */
    private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext(),
  ) {}

  /**
   * DownloadPermissionGuard.canActivate: a stored file is served only after a permission check
   * In plain words: needs the verified caller (set by the route guard) and a plain file id from the path; asks the owner's check
   * whether the caller may download this file; anything but a clear yes (no, an error, no answer, too slow) is the same refusal,
   * and the refusal is recorded.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-08
   * @contract none
   * @ac       AC-US-PLT01-004-01
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<DownloadRequest>();
    const caller = req.caller;
    const id = req.params?.id ?? req.params?.fileId;
    if (!text(caller?.userId) || !text(caller?.tenantId) || typeof id !== 'string' || !WORD.test(id)) throw new AccessDeniedException();
    const who = caller as CallerIdentity;
    const scope = { tenantId: who.tenantId, ...(text(who.unitId) ? { unitId: who.unitId } : {}) };
    return this.tenant.run(scope, () => this.decide(who, id));
  }

  private async decide(who: CallerIdentity, id: string): Promise<boolean> {
    const yes = await this.runner.runOrThrow(() => this.access.canDownload(who, id), { tenant: who.tenantId });
    if (yes !== true) {
      await this.record(who, id);
      throw new AccessDeniedException();
    }
    return true;
  }

  private async record(caller: CallerIdentity, fileId: string): Promise<void> {
    try {
      await this.audit.recordRefusal({
        what: `refused: ${caller.userId} may not download file ${fileId}`,
        actorId: caller.userId,
        tenantId: caller.tenantId,
        ...(text(caller.unitId) ? { unitId: caller.unitId } : {}),
      });
    } catch {
      /* the refusal stands even when the entry cannot be written */
    }
  }
}
