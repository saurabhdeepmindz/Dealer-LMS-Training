/**
 * @file    tenant-context.interceptor.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/tenant-context.interceptor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-08
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TenantContextInterceptor: intercept. Guarded request: who may do what, and one tenant never sees another. In plain words: Registered once per app (APP_INTERCEPTOR); epics never set the tenant.
 */

import { Observable } from 'rxjs';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { AccessDeniedException } from '../errors/access-denied.exception.js';

/** What the interceptor needs from TenantContext (structural). */
export interface TenantScopeRunner {
  run<T>(scope: { tenantId: string; unitId?: string }, work: () => T): T;
}

/**
 * TenantContextInterceptor: intercept. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Registered once per app (APP_INTERCEPTOR); epics never set the tenant.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-08
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-08
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @dependencies none (framework only)
 */
export class TenantContextInterceptor implements NestInterceptor {
  // @fix DEF-PLT-005: a public route has no verified caller; its service sets the tenant from the dealer token or the handle.
  constructor(
    private readonly tenantContext: TenantScopeRunner,
    private readonly publicRoutes: { isPublic(method: string, path: string): boolean } = { isPublic: () => false },
  ) {}

  /**
   * Runs the rest of the request inside the tenant (and unit) of the caller that RouteGuard verified (`request.caller`).
   * Nothing the client sent (body, query, path, header) is read. No verified caller or no tenant: refused, the handler does not run.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<{ method?: unknown; url?: unknown; caller?: { tenantId?: unknown; unitId?: unknown } }>();
    // @fix DEF-PLT-005
    const path = typeof request?.url === 'string' ? request.url.split(/[?#]/)[0] ?? '' : '';
    if (typeof request?.method === 'string' && path !== '' && this.publicRoutes.isPublic(request.method, path)) return next.handle();
    const caller = request?.caller;
    const tenantId = caller?.tenantId;
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new AccessDeniedException();
    const unitId = typeof caller?.unitId === 'string' && caller.unitId !== '' ? caller.unitId : undefined;
    return new Observable((subscriber) => {
      const inner = this.tenantContext.run(unitId ? { tenantId, unitId } : { tenantId }, () => next.handle().subscribe(subscriber));
      return () => inner.unsubscribe();
    });
  }
}
