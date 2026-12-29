/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/security/src/guards/tenant-open.guard.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-10
 * @story US-PLT02-003
 * @contract none (platform)
 * @slice 3  @action new  @kind other
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */

import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import type { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import type { CallerIdentity } from '../services/permission-resolver.service.js';
import type { PublicRouteChecker } from './session.guard.js';
import type { RefusalRecorder } from './route.guard.js';

/** What the guard needs from TenantContext.requireTenant. */
export interface TenantReader {
  requireTenant(): string;
}
/** What the guard needs from TenantResolverPort.statusOf (the status is read fresh every time). */
export interface TenantStatusReader {
  statusOf(tenantId: string): Promise<string | null>;
}
/** What the guard needs from PermissionResolver. */
export interface RightsReader {
  resolve(caller: CallerIdentity): Promise<ReadonlySet<string>>;
  has(permissions: ReadonlySet<string>, permission: string): boolean;
}
/** What the guard needs from SessionEnd.end. */
export interface TenantSessionEnder {
  end(target: { tenantId: string; ownerId: string }, reason: 'administrator'): Promise<unknown>;
}

interface GuardRequest {
  method?: unknown;
  url?: unknown;
  caller?: CallerIdentity;
}

const SETUP_RIGHTS = ['tenant.setup', 'platform.operate'] as const;
const CLOSED = ['suspended', 'offboarded'];
type Verdict = { allowed: true } | { allowed: false; caller: CallerIdentity; why: string };

/**
 * Class RTM: ST-PLT02-003-BE-10 | US-PLT02-003 | none (platform) | criteria none of its own (platform controls apply)
 * @class TenantOpenGuard
 * In plain words: Part of the story. Others use it: Global, after SessionGuard. An epic writes nothing; a suspended or offboarded tenant is refused here with the standard message and its sessions end.
 * @dependencies TenantResolverPort.statusOf (ST-PLT02-003-BE-07); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); SessionEnd.end (LLD-EPIC-PLT-01, ST-PLT01-010-BE-06); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantOpenGuard implements CanActivate {
  constructor(
    private readonly tenants: TenantReader,
    private readonly status: TenantStatusReader,
    private readonly publicRoutes: PublicRouteChecker,
    private readonly rights: RightsReader,
    private readonly sessions: TenantSessionEnder,
    private readonly audit: RefusalRecorder,
    private readonly runner: FailClosedRunner,
    /** Gives the tenant and unit to the repositories (guards run before any interceptor). Stateless, so it is given by default. */
    private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext(),
  ) {}

  /** True for a public route or an open tenant; a tenant that is being set up lets in only its set-up rights; a closed one refuses everybody. */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<GuardRequest>();
    const method = typeof request?.method === 'string' ? request.method : '';
    const path = typeof request?.url === 'string' ? request.url.split(/[?#]/)[0] ?? '' : '';
    if (method !== '' && path !== '' && this.publicRoutes.isPublic(method, path)) return true;
    const verdict = await this.runner.runOrThrow<Verdict>(() => this.decide(request), { route: `${method} ${path}` });
    if (verdict.allowed) return true;
    const { tenantId, unitId } = verdict.caller;
    await this.tenant.run({ tenantId, ...(unitId ? { unitId } : {}) }, () => this.refuse(verdict.caller, `${method} ${path} refused: ${verdict.why}`));
    throw new AccessDeniedException();
  }

  private async decide(request: GuardRequest): Promise<Verdict> {
    const caller = request?.caller;
    if (!caller || typeof caller.userId !== 'string' || typeof caller.tenantId !== 'string') throw new Error('TenantOpenGuard: no caller on the request');
    const tenantId = this.tenants.requireTenant();
    if (tenantId !== caller.tenantId) return { allowed: false, caller, why: 'the tenant of the caller is not the tenant of the request' };
    const status = await this.status.statusOf(tenantId);
    if (status === 'open') return { allowed: true };
    if (status === 'created' || status === 'configured') return this.setupVerdict(caller, status);
    return { allowed: false, caller, why: `the tenant is ${CLOSED.includes(status ?? '') ? status : 'not known'}` };
  }

  private async setupVerdict(caller: CallerIdentity, status: string): Promise<Verdict> {
    const held = await this.rights.resolve(caller);
    if (SETUP_RIGHTS.some((right) => this.rights.has(held, right))) return { allowed: true };
    return { allowed: false, caller, why: `the tenant is ${status} and the caller has no set-up right` };
  }

  /** The refusal is written; for a closed tenant the sessions of the caller end too. A failure of the end does not turn the refusal into an allow. */
  private async refuse(caller: CallerIdentity, what: string): Promise<void> {
    if (/the tenant is (suspended|offboarded)/.test(what)) {
      await this.sessions.end({ tenantId: caller.tenantId, ownerId: caller.userId }, 'administrator').catch(() => undefined);
    }
    await this.audit.recordRefusal({ what, actorId: caller.userId, tenantId: caller.tenantId, unitId: caller.unitId });
  }
}
