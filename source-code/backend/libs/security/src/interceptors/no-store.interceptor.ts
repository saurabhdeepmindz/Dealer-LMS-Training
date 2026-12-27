/**
 * @file    no-store.interceptor.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/no-store.interceptor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-05
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * NoStoreInterceptor: intercept. Nothing sensitive in answers and logs, no failure detail. In plain words: Put @NoStore() on a route that returns tokens, personal data or documents.
 */

import { UseInterceptors } from '@nestjs/common';
import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import type { Observable } from 'rxjs';

type HeaderSetter = { setHeader?: (name: string, value: string) => unknown };

/**
 * NoStoreInterceptor: intercept. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Put @NoStore() on a route that returns tokens, personal data or documents.
 * The header is set before the route runs, so a refusal (401, 403) or a failure (500) of the route carries it too.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-05
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-05
 * @contract none
 * @ac       AC-US-PLT01-011-02
 * @owasp A02 AC-SEC-PLT-11
 * @dependencies none (framework only)
 */
export class NoStoreInterceptor implements NestInterceptor {
  /**
   * NoStoreInterceptor.intercept: No-store header on responses that carry tokens, personal data or documents
   * In plain words: adds Cache-Control no-store (and Pragma no-cache for old proxies) and lets the route run.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-05
   * @contract none
   * @ac       AC-US-PLT01-011-02
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const res = context.switchToHttp().getResponse<HeaderSetter>();
    if (typeof res?.setHeader === 'function') {
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Pragma', 'no-cache');
    }
    return next.handle();
  }
}

/** Route decorator: `@NoStore()` puts NoStoreInterceptor on the route or the controller. */
export const NoStore = (): MethodDecorator & ClassDecorator => UseInterceptors(NoStoreInterceptor);
