/**
 * @file    security-headers.interceptor.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/interceptors/security-headers.interceptor.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-BE-02
 * @story   US-PLT01-003
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecurityHeadersInterceptor: intercept. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Registered once per app; every API response carries the set.
 */

import type { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import type { Observable } from 'rxjs';

type HeaderResponse = { setHeader?: (name: string, value: string) => unknown; removeHeader?: (name: string) => unknown };

export interface SecurityHeadersOptions {
  /** Age of the transport policy in seconds; at least one year. Default two years. */
  readonly hstsMaxAgeSeconds?: number;
}

const ONE_YEAR = 31_536_000;
const TWO_YEARS = 63_072_000;

/**
 * SecurityHeadersInterceptor: intercept. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Registered once per app; every API response carries the set.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-BE-02
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-BE-02
 * @contract none
 * @ac       AC-US-PLT01-003-02
 * @dependencies none (framework only)
 */
export class SecurityHeadersInterceptor implements NestInterceptor {
  private readonly set: Readonly<Record<string, string>>;

  constructor(options: SecurityHeadersOptions = {}) {
    this.set = SecurityHeadersInterceptor.headers(options);
  }

  /** The project's header set for an API answer (the page shell sends its own set from the front end). */
  static headers(options: SecurityHeadersOptions = {}): Readonly<Record<string, string>> {
    const age = options.hstsMaxAgeSeconds ?? TWO_YEARS;
    if (!Number.isSafeInteger(age) || age < ONE_YEAR) throw new Error('SecurityHeadersInterceptor: the transport policy must last at least one year');
    return Object.freeze({
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Strict-Transport-Security': `max-age=${age}; includeSubDomains`,
    });
  }

  /**
   * SecurityHeadersInterceptor.intercept: Header set on every response
   * In plain words: puts the project's header set on the response BEFORE the route runs (so an error answer has it too), hides the
   * server product header and lets the route run.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-BE-02
   * @contract none
   * @ac       AC-US-PLT01-003-02
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const res = context.switchToHttp().getResponse<HeaderResponse>();
    if (typeof res?.setHeader === 'function') {
      for (const [name, value] of Object.entries(this.set)) res.setHeader(name, value);
      if (typeof res.removeHeader === 'function') res.removeHeader('X-Powered-By');
    }
    return next.handle();
  }
}
