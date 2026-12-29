/**
 * @file    secure-bootstrap.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/secure-bootstrap.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-05
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecureBootstrap: apply. Secure settings, transport, encryption, least rights. In plain words: Called by main.ts of every app.
 */

import { randomUUID } from 'node:crypto';
import { runInRequestScope } from '@libs/observability';
import { SAFE_REQUEST_ID } from '../filters/standard-error.filter.js';

/** The part of a Nest app that the start-up uses (the real INestApplication has all of it). */
export interface BootstrapApp {
  use(handler: (req: any, res: any, next: () => void) => void): unknown;
  useBodyParser?(type: string, options: { limit: number }): unknown;
  useGlobalGuards(...guards: any[]): unknown;
  useGlobalInterceptors(...interceptors: any[]): unknown;
  useGlobalPipes(...pipes: any[]): unknown;
  useGlobalFilters(...filters: any[]): unknown;
}

/**
 * The global pieces of the LLD. Only the error filter is required today; the others are built by later stories and
 * are passed in when they exist (no stand-in is made here). The ORDER is fixed by `apply`, not by the caller.
 */
export interface GlobalPieces {
  readonly securityHeadersInterceptor?: unknown;
  readonly rateLimitGuard?: unknown;
  readonly sessionGuard?: unknown;
  readonly routeGuard?: unknown;
  readonly strictValidationPipe?: unknown;
  // @fix DEF-PLT-005
  readonly tenantContextInterceptor?: unknown;
  readonly idempotencyInterceptor?: unknown;
  readonly standardErrorFilter: unknown;
}

export interface BootstrapOptions {
  readonly appEnv: string;
  /** The https address of the service; a redirect always goes here, never to the Host header the caller sent. */
  readonly publicBaseUrl: string;
  readonly maxBodyBytes: number;
  readonly docsEnabled: boolean;
  /** True only behind a load balancer that sets x-forwarded-proto itself. */
  readonly trustForwardedProto: boolean;
  readonly pieces: GlobalPieces;
  /** @fix DEF-PLT-010: the origins that may change state with a sign-in cookie. None given: every such request is refused. */
  readonly allowedOrigins?: readonly string[];
  /** Mounts Swagger or the OpenAPI file; never called in production. */
  readonly mountDocs?: () => void;
}

export interface BootstrapSummary {
  readonly registered: readonly string[];
}

const SAFE_METHODS = ['GET', 'HEAD'];
// @fix DEF-PLT-010
const UNCHANGING_METHODS = ['GET', 'HEAD', 'OPTIONS'];
const SIGN_IN_COOKIE = /(?:^|;)\s*(?:access_token|refresh_token)=/;
const REGISTRATION = [
  ['guards', ['rateLimitGuard', 'sessionGuard', 'routeGuard']],
  ['interceptors', ['securityHeadersInterceptor', 'tenantContextInterceptor', 'idempotencyInterceptor']],
  ['pipes', ['strictValidationPipe']],
  ['filters', ['standardErrorFilter']],
] as const;

/**
 * SecureBootstrap: apply. Secure settings, transport, encryption, least rights.
 * In plain words: Called by main.ts of every app. Plain HTTP is redirected (GET, HEAD) or refused with 426 outside a
 * developer machine; a body that announces more than the limit is refused with 413 and the parsers get the same
 * limit; the global guards, interceptors, pipe and filter are registered in the fixed order of the LLD; the
 * documentation is never mounted in production.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-05
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-05
 * @contract none
 * @ac       AC-US-PLT01-014-01
 * @ac       AC-US-PLT01-014-03
 * @owasp A02 AC-SEC-PLT-06
 * @dependencies SecurityConfig
 */
export class SecureBootstrap {
  /**
   * SecureBootstrap.apply: Plain HTTP refused or redirected; secure transport to database, cache and outside calls
   * In plain words: sets the app up once; returns the names of the global pieces it registered.
   *
   * @story    US-PLT01-014
   * @subtask  ST-PLT01-014-BE-05
   * @contract none
   * @ac       AC-US-PLT01-014-01
   */
  apply(app: BootstrapApp, options: BootstrapOptions): BootstrapSummary {
    if (!Number.isInteger(options.maxBodyBytes) || options.maxBodyBytes < 1) throw new Error('SecureBootstrap: maxBodyBytes must be a positive whole number');
    if (options.pieces?.standardErrorFilter === undefined) throw new Error('SecureBootstrap: standardErrorFilter is required');
    app.use(this.requestGate(options));
    app.useBodyParser?.('json', { limit: options.maxBodyBytes });
    app.useBodyParser?.('urlencoded', { limit: options.maxBodyBytes });
    const registered = this.register(app, options.pieces);
    if (options.appEnv !== 'production' && options.docsEnabled) options.mountDocs?.();
    return { registered };
  }

  private requestGate(options: BootstrapOptions) {
    const enforceTls = options.appEnv !== 'local';
    return (req: any, res: any, next: () => void): void => {
      if (enforceTls && !SecureBootstrap.isSecure(req, options.trustForwardedProto)) {
        if (SAFE_METHODS.includes(String(req.method).toUpperCase())) {
          res.redirect(308, new URL(String(req.url ?? '/'), options.publicBaseUrl).toString());
        } else {
          res.status(426).json(SecureBootstrap.body('HTTPS_REQUIRED', 'Use a secure connection.'));
        }
        return;
      }
      const announced = Number(req.headers?.['content-length']);
      if (Number.isFinite(announced) && announced > options.maxBodyBytes) {
        res.status(413).json(SecureBootstrap.body('PAYLOAD_TOO_LARGE', 'The request is too large.'));
        return;
      }
      // @fix DEF-PLT-010: SameSite does not stop another subdomain, so the origin is compared exactly
      if (SecureBootstrap.isForeignCookieChange(req, options.allowedOrigins)) {
        res.status(403).json(SecureBootstrap.body('ACCESS_DENIED', 'You are not allowed to do this.'));
        return;
      }
      // @fix DEF-PLT-003: one id per request, for the answer of a failure and for every line logged while serving it
      const sent = req.headers?.['x-request-id'];
      const requestId = typeof sent === 'string' && SAFE_REQUEST_ID.test(sent) ? sent : randomUUID();
      if (req.headers) req.headers['x-request-id'] = requestId;
      runInRequestScope(requestId, next);
    };
  }

  private static isForeignCookieChange(req: any, allowed: readonly string[] = []): boolean {
    if (UNCHANGING_METHODS.includes(String(req.method).toUpperCase())) return false;
    if (!SIGN_IN_COOKIE.test(String(req.headers?.cookie ?? ''))) return false;
    const origin = req.headers?.origin;
    return typeof origin !== 'string' || !allowed.includes(origin);
  }

  private register(app: BootstrapApp, pieces: GlobalPieces): string[] {
    const registered: string[] = [];
    const add: Record<string, (...items: unknown[]) => unknown> = {
      guards: (...i) => app.useGlobalGuards(...i),
      interceptors: (...i) => app.useGlobalInterceptors(...i),
      pipes: (...i) => app.useGlobalPipes(...i),
      filters: (...i) => app.useGlobalFilters(...i),
    };
    for (const [kind, names] of REGISTRATION) {
      for (const name of names) {
        const piece = (pieces as unknown as Record<string, unknown>)[name];
        if (piece === undefined) continue;
        add[kind](piece);
        registered.push(name);
      }
    }
    return registered;
  }

  private static isSecure(req: any, trustForwarded: boolean): boolean {
    if (req.secure === true) return true;
    return trustForwarded && String(req.headers?.['x-forwarded-proto'] ?? '').toLowerCase() === 'https';
  }

  /** The standard failure body for an answer that is sent before the error filter exists (no request id is known yet). */
  private static body(code: string, message: string): { code: string; message: string; requestId: string; fields: never[] } {
    return { code, message, requestId: 'none', fields: [] };
  }
}
