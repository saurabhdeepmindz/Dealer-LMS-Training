/**
 * @file    route.guard.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/route.guard.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-01
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RouteGuard: canActivate, readCaller. Guarded request: who may do what, and one tenant never sees another. In plain words: Add @RequirePermission('x') on the route; the guard is global, nothing else to write.
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */

import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { AccessDeniedException } from '../errors/access-denied.exception.js';
import { RequirePermission } from '../decorators/require-permission.decorator.js';
import type { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import type { CallerIdentity, PermissionResolver } from '../services/permission-resolver.service.js';
import type { PublicRouteChecker, TokenVerifier } from './session.guard.js';

/** What the guard needs from AccessTokenService.verify: the claims with the unit. */
export interface CallerTokenVerifier {
  verify(token: string, audience: string): Promise<{ userId: string; tenantId: string; unitId?: string }>;
}

/** What the guard needs from AuditWriter.recordRefusal. */
export interface RefusalRecorder {
  recordRefusal(event: { what: string; actorId?: string; tenantId?: string; unitId?: string }): Promise<unknown>;
}

interface GuardRequest {
  method?: unknown;
  url?: unknown;
  headers?: Record<string, unknown>;
  caller?: CallerIdentity;
}

const BEARER = /^Bearer ([A-Za-z0-9._~+/=-]{1,4096})$/;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
type Verdict = { allowed: true; caller: CallerIdentity } | { allowed: false; caller?: CallerIdentity; why: string; unauthenticated?: true };
void (null as unknown as TokenVerifier);

/** The security event of a caller refused for want of a sign-in (401). */
export const UNAUTHENTICATED_EVENT = 'access_unauthenticated';

/**
 * RouteGuard: canActivate, readCaller. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Add @RequirePermission('x') on the route; the guard is global, nothing else to write.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-01
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-01
 * @contract none
 * @ac       AC-US-PLT01-001-01
 * @ac       AC-US-PLT01-001-03
 * @owasp A01 AC-SEC-PLT-01
 * @owasp A01 AC-SEC-PLT-03
 * @dependencies AccessTokenService.verify, PermissionResolver.resolve, FailClosedRunner.run, AuditWriter.recordRefusal, PublicRouteList.isPublic
 */
export class RouteGuard implements CanActivate {
  constructor(
    private readonly tokens: CallerTokenVerifier,
    private readonly permissions: PermissionResolver,
    private readonly publicRoutes: PublicRouteChecker,
    private readonly audit: RefusalRecorder,
    private readonly runner: FailClosedRunner,
    private readonly audience: string,
    /** The security log. Given by default, so that wiring a guard cannot leave the logging out. */
    private readonly events: Pick<SecurityEventEmitter, 'emit'> = new SecurityEventEmitter(new MaskedLogger()),
    /** Gives the tenant and unit to the repositories (guards run before any interceptor). Stateless, so it is given by default. */
    private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext(),
  ) {}

  /**
   * True for a public route (the written list), or when the verified caller holds the permission written on the route. Everything else is
   * refused: no or bad token 401 (a security-log line, no audit entry: nobody is known to write one for); no permission, no tenant or unit, or no permission written on the route: a refusal entry and AccessDeniedException;
   * a check that breaks or is too slow: refused by the fail-closed runner.
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<GuardRequest>();
    const method = typeof request?.method === 'string' ? request.method : '';
    const path = typeof request?.url === 'string' ? request.url.split(/[?#]/)[0] ?? '' : '';
    if (method !== '' && path !== '' && this.publicRoutes.isPublic(method, path)) return true;
    const needed = RequirePermission.forRoute(context.getHandler(), context.getClass());
    const verdict = await this.runner.runOrThrow<Verdict>(() => this.decide(request, needed), { route: `${method} ${path}` });
    if (!verdict.allowed && verdict.unauthenticated) {
      this.events.emit(UNAUTHENTICATED_EVENT, { route: `${method} ${path}` });
      throw new SessionExpiredException();
    }
    if (!verdict.allowed) {
      await this.recordRefusal(`${method} ${path} refused: ${verdict.why}`, verdict.caller);
      throw new AccessDeniedException();
    }
    request.caller = verdict.caller;
    return true;
  }

  /** The entry is written inside the tenant and unit of the caller; with no caller there is no tenant to write it for. */
  private async recordRefusal(what: string, caller: CallerIdentity | undefined): Promise<void> {
    if (!caller) {
      await this.audit.recordRefusal({ what });
      return;
    }
    const who = { actorId: caller.userId, tenantId: caller.tenantId, unitId: caller.unitId };
    await this.tenant.run({ tenantId: caller.tenantId, unitId: caller.unitId }, () => this.audit.recordRefusal({ what, ...who }));
  }

  /** The caller of a good token (never from the body, query, path or other headers). No or bad token: 401. */
  async readCaller(request: GuardRequest): Promise<{ userId: string; tenantId: string; unitId?: string }> {
    const header = request?.headers?.authorization;
    const token = typeof header === 'string' ? BEARER.exec(header)?.[1] : undefined;
    if (token === undefined) throw new SessionExpiredException();
    const claims = await this.tokens.verify(token, this.audience);
    return { userId: claims.userId, tenantId: claims.tenantId, ...(text(claims.unitId) ? { unitId: claims.unitId } : {}) };
  }

  private async decide(request: GuardRequest, needed: string | undefined): Promise<Verdict> {
    let claims: { userId: string; tenantId: string; unitId?: string };
    try {
      claims = await this.readCaller(request);
    } catch (error) {
      if (error instanceof SessionExpiredException) return { allowed: false, why: 'no valid token', unauthenticated: true };
      throw error;
    }
    if (!text(claims.userId) || !text(claims.tenantId) || !text(claims.unitId)) return { allowed: false, why: 'the token has no user, tenant or unit' };
    const caller: CallerIdentity = { userId: claims.userId, tenantId: claims.tenantId, unitId: claims.unitId };
    if (needed === undefined) return { allowed: false, caller, why: 'no permission is written on the route' };
    const held = await this.permissions.resolve(caller);
    if (!this.permissions.has(held, needed)) return { allowed: false, caller, why: `missing ${needed}` };
    return { allowed: true, caller };
  }
}
