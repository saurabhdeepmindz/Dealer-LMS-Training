/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/guards/customer-idle.guard.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-003-BE-02
 * @story US-CUS02-003
 * @contract all signed-in routes
 * @slice 3  @action new  @kind service
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */
import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import type { CustomerSessionService, IdleSessionPolicy, SessionDeviceKinds, SessionRepository, SessionService } from '@libs/identity';
import type { FailClosedRunner } from '@libs/security';

/** What the guard needs of AccessTokenService.verify. */
export interface IdleTokenVerifier {
  verify(token: string, audience: string): Promise<{ userId: string; tenantId: string; sessionId: string; unitId?: string }>;
}

/** What the guard needs of PublicRouteList.isPublic. */
export interface IdlePublicRoutes {
  isPublic(method: string, path: string): boolean;
}

export interface CustomerIdleGuardDeps {
  readonly tokens: IdleTokenVerifier;
  /** Read only: the guard reads the stored last activity before anything moves it. */
  readonly sessions: Pick<SessionRepository, 'findById'>;
  readonly policy: Pick<IdleSessionPolicy, 'assertActive'>;
  /** CustomerSessionService.end with the reason idle: the same end as the idle time-out. */
  readonly ender: Pick<CustomerSessionService, 'end'>;
  readonly touch: Pick<SessionService, 'touch'>;
  readonly publicRoutes: IdlePublicRoutes;
  readonly runner: FailClosedRunner;
  readonly deviceKinds?: SessionDeviceKinds;
  readonly audience: string;
  /** Gives the tenant and unit to the repositories; TenantContext by default. */
  readonly tenant?: Pick<TenantContext, 'run'>;
}

interface GuardRequest {
  method?: unknown;
  url?: unknown;
  headers?: Record<string, unknown>;
}

type Claims = { userId: string; tenantId: string; sessionId: string; unitId?: string };
type Scope = { readonly tenantId: string; readonly unitId?: string };
type Verdict = { readonly kind: 'ok' } | { readonly kind: 'gone' } | { readonly kind: 'idle'; readonly scope: Scope; readonly familyId: string };

const BEARER = /^Bearer ([A-Za-z0-9._~+/=-]{1,4096})$/;

/**
 * Class RTM: ST-CUS02-003-BE-02 | US-CUS02-003 | API-AUTH-04 | criteria AC-SEC-CUS-21-01, AC-SEC-CUS-21-04
 * @class CustomerIdleGuard
 * @owasp A07 AC-SEC-CUS-21-01
 * @owasp A04 AC-SEC-CUS-21-04
 * Control (A04): If the session service fails during the idle check the request is refused, never allowed [Reuse FailClosedRunner.run (LLD-EPIC-PLT-01)]
 * Control (A07): A session idle past the limit is refused on any request even if the kiosk timer did not run [Reuse SessionService.validate (LLD-EPIC-PLT-01)]
 * In plain words: Global guard for the customer routes. It is registered BEFORE SessionGuard (the platform guard moves the last activity when it validates,
 * so the idle check has to read the stored time first). It checks the token itself, reads the session without a change, and asks IdleSessionPolicy.assertActive
 * (the idle limit of the tenant, decided from the server clock). Past the limit it ends the session with the reason idle (the same end as the idle time-out) and
 * refuses with SessionExpiredException (401); inside the limit it records the request as use. The whole check runs inside FailClosedRunner: a settings or session
 * store that cannot answer, or a check that takes too long, refuses the request (403) and is never allowed. A public route is let through.
 * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); CustomerSessionService.end (ST-CUS01-005-BE-05); SessionService.touch (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02); SessionExpiredException (LLD-EPIC-PLT-01, ST-PLT01-010-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerIdleGuard implements CanActivate {
  constructor(private readonly deps: CustomerIdleGuardDeps) {}

  /**
   * @story US-CUS02-003  @contract API-AUTH-04  @subtask ST-CUS02-003-BE-02
   * In plain words: true for a public route or a session inside its idle limit; 401 for a session past it (ended here); 403 when the check cannot answer.
   * @dependencies FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); IdleSessionPolicy.assertActive (ST-CUS02-003-BE-04); SessionService.touch (LLD-EPIC-PLT-01, ST-PLT01-010-BE-02)
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<GuardRequest>();
    const method = typeof request?.method === 'string' ? request.method : '';
    const path = typeof request?.url === 'string' ? (request.url.split(/[?#]/)[0] ?? '') : '';
    if (method !== '' && path !== '' && this.deps.publicRoutes.isPublic(method, path)) return true;
    const header = request?.headers?.authorization;
    const token = typeof header === 'string' ? BEARER.exec(header)?.[1] : undefined;
    if (token === undefined) throw new SessionExpiredException();
    const verdict = await this.deps.runner.runOrThrow(() => this.check(token), { route: `${method} ${path}` });
    if (verdict.kind === 'gone') throw new SessionExpiredException();
    if (verdict.kind === 'idle') {
      await this.inScope(verdict.scope, () => this.deps.ender.end({ tenantId: verdict.scope.tenantId, familyId: verdict.familyId, reason: 'idle' })).catch(() => undefined);
      throw new SessionExpiredException();
    }
    return true;
  }

  private async check(token: string): Promise<Verdict> {
    let claims: Claims;
    try {
      claims = await this.deps.tokens.verify(token, this.deps.audience);
    } catch (error) {
      if (error instanceof SessionExpiredException) return { kind: 'gone' };
      throw error;
    }
    const scope: Scope = { tenantId: claims.tenantId, ...(claims.unitId ? { unitId: claims.unitId } : {}) };
    return this.inScope(scope, () => this.checkSession(claims, scope));
  }

  private inScope<T>(scope: Scope, work: () => T): T {
    return (this.deps.tenant ?? new TenantContext()).run(scope, work);
  }

  private async checkSession(claims: Claims, scope: Scope): Promise<Verdict> {
    const session = await this.deps.sessions.findById(claims.tenantId, claims.sessionId);
    if (!session || !session.isActive()) return { kind: 'gone' };
    const kind = (await this.deps.deviceKinds?.kindOf(claims.tenantId, session.id)) ?? 'kiosk';
    try {
      await this.deps.policy.assertActive(session, kind);
    } catch (error) {
      if (error instanceof SessionExpiredException) return { kind: 'idle', scope, familyId: session.family_id };
      throw error;
    }
    await this.deps.touch.touch(claims.tenantId, session.id);
    return { kind: 'ok' };
  }
}
