/**
 * @file    session.guard.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/guards/session.guard.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-08
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionGuard: canActivate. Sessions: token, expiry, rotation, one way to end. In plain words: Global; runs before RouteGuard.
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */

import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { SessionExpiredException } from '@libs/identity';
import { TenantContext } from '@libs/database';
import { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { FailClosedRunner } from '../services/fail-closed-runner.service.js';
import { UNAUTHENTICATED_EVENT } from './route.guard.js';

/** What the guard needs from AccessTokenService.verify. */
export interface TokenVerifier {
  verify(token: string, audience: string): Promise<{ userId: string; tenantId: string; sessionId: string; unitId?: string }>;
}

/** What the guard needs from SessionService.validate. */
export interface SessionValidator {
  validate(tenantId: string, sessionId: string): Promise<unknown>;
}

/** What the guard needs from PublicRouteList.isPublic. */
export interface PublicRouteChecker {
  isPublic(method: string, path: string): boolean;
}

interface GuardRequest {
  method?: unknown;
  url?: unknown;
  headers?: Record<string, unknown>;
  session?: { sessionId: string; ownerId: string; tenantId: string };
}

const BEARER = /^Bearer ([A-Za-z0-9._~+/=-]{1,4096})$/;

/**
 * SessionGuard: canActivate. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Global; runs before RouteGuard.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-08
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-08
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @dependencies none (framework only)
 */
export class SessionGuard implements CanActivate {
  constructor(
    private readonly tokens: TokenVerifier,
    private readonly sessions: SessionValidator,
    private readonly publicRoutes: PublicRouteChecker,
    private readonly runner: FailClosedRunner,
    private readonly audience: string,
    /** The security log. Given by default, so that wiring a guard cannot leave the logging out. */
    private readonly events: Pick<SecurityEventEmitter, 'emit'> = new SecurityEventEmitter(new MaskedLogger()),
    /** Gives the tenant and unit to the repositories (guards run before any interceptor). Stateless, so it is given by default. */
    private readonly tenant: Pick<TenantContext, 'run'> = new TenantContext(),
  ) {}

  /** True for a public route, or when the token is good and the session is live; otherwise 401 (or a fail-closed refusal when a check breaks). */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<GuardRequest>();
    const method = typeof request?.method === 'string' ? request.method : '';
    const path = typeof request?.url === 'string' ? request.url.split(/[?#]/)[0] ?? '' : '';
    if (method !== '' && path !== '' && this.publicRoutes.isPublic(method, path)) return true;
    const token = this.bearer(request);
    const route = `${method} ${path}`;
    if (token === undefined) this.refuse(route);
    const result = await this.runner.runOrThrow(async () => {
      let tenant: string | undefined;
      try {
        const claims = await this.tokens.verify(token, this.audience);
        tenant = claims.tenantId;
        const scope = { tenantId: claims.tenantId, ...(claims.unitId ? { unitId: claims.unitId } : {}) };
        await this.tenant.run(scope, () => this.sessions.validate(claims.tenantId, claims.sessionId));
        return { ok: true as const, session: { sessionId: claims.sessionId, ownerId: claims.userId, tenantId: claims.tenantId } };
      } catch (error) {
        if (error instanceof SessionExpiredException) return { ok: false as const, tenant };
        throw error;
      }
    }, { route: `${method} ${path}` });
    if (!result.ok) this.refuse(route, result.tenant);
    request.session = result.session;
    return true;
  }

  /** 401, with a security-log line: the route and, when the token itself was good, the tenant. Never the token. */
  private refuse(route: string, tenant?: string): never {
    this.events.emit(UNAUTHENTICATED_EVENT, { route, ...(tenant ? { tenant } : {}) });
    throw new SessionExpiredException();
  }

  private bearer(request: GuardRequest): string | undefined {
    const header = request?.headers?.authorization;
    return typeof header === 'string' ? BEARER.exec(header)?.[1] : undefined;
  }
}
