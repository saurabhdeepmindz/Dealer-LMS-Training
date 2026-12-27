/**
 * @file    proxy.ts
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/src/proxy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-04
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ShellProxy: applyHeaders, checkOrigin. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Origin not on the list is refused.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SecurityHeaderSet } from '@/lib/security/security-header-set';

/** What the proxy reads from a request. A Request and a NextRequest both fit. */
export interface ProxyRequest {
  readonly method: string;
  readonly headers: { get(name: string): string | null };
}

const WRITES = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
const ORIGIN = /^https:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?$/;

/**
 * ShellProxy: applyHeaders, checkOrigin. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Origin not on the list is refused.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-04
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-04
 * @contract none
 * @ac       AC-US-PLT01-003-02
 * @ac       AC-US-PLT01-003-03
 * @owasp A05 AC-SEC-PLT-28
 * @dependencies SecurityHeaderSet.build
 */
export class ShellProxy {
  private readonly origins: ReadonlySet<string>;

  constructor(
    origins: readonly string[],
    private readonly headerSet: SecurityHeaderSet = new SecurityHeaderSet(),
  ) {
    for (const o of origins) if (!ORIGIN.test(o)) throw new Error(`ShellProxy: "${o}" is not an exact https origin`);
    this.origins = new Set(origins);
  }

  /** Reads the same list of origins as the API (setting `ALLOWED_ORIGINS`, comma-separated). Nothing means an empty list. */
  static fromSetting(setting: string | undefined, headerSet?: SecurityHeaderSet): ShellProxy {
    const list = (setting ?? '').split(',').map((s) => s.trim()).filter((s) => s !== '');
    return new ShellProxy(list, headerSet);
  }

  /**
   * ShellProxy.applyHeaders: Origin not on the list is refused
   * In plain words: makes a new nonce for this response, builds the header set with it, puts it on the response and returns the nonce.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-04
   * @contract none
   * @ac       AC-US-PLT01-003-03
   * @dependencies SecurityHeaderSet.build
   */
  applyHeaders(response: { readonly headers: Headers }): string {
    const nonce = SecurityHeaderSet.newNonce();
    for (const [name, value] of Object.entries(this.headerSet.build(nonce))) response.headers.set(name, value);
    return nonce;
  }

  /**
   * ShellProxy.checkOrigin: refuse a state-changing request from an origin that is not listed
   * In plain words: a write (POST, PUT, PATCH, DELETE) must come from an origin on the list; without an Origin header only a request
   * the browser marks as same-origin, typed by the user or sent by a tool (no Sec-Fetch-Site) goes through. Returns the refusal
   * (403, the standard failure body) or null.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-04
   * @contract none
   * @ac       AC-US-PLT01-003-02
   * @ac       AC-US-PLT01-003-03
   */
  checkOrigin(request: ProxyRequest): Response | null {
    if (!WRITES.has(request.method.toUpperCase())) return null;
    const origin = request.headers.get('origin');
    const allowed = origin === null ? ShellProxy.quietSite(request.headers.get('sec-fetch-site')) : this.origins.has(origin);
    return allowed ? null : this.refusal();
  }

  private static quietSite(site: string | null): boolean {
    return site === null || site === 'same-origin' || site === 'none';
  }

  private refusal(): Response {
    const body = { code: 'ORIGIN_NOT_ALLOWED', message: 'This request is not allowed.', requestId: crypto.randomUUID(), fields: [] };
    const res = new Response(JSON.stringify(body), { status: 403, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
    this.applyHeaders(res);
    return res;
  }
}

/** The entry that Next runs before every matched request. */
export function proxy(request: NextRequest): Response {
  const shell = ShellProxy.fromSetting(process.env.ALLOWED_ORIGINS);
  const refusal = shell.checkOrigin(request);
  if (refusal) return refusal;
  const forwarded = new Headers(request.headers);
  forwarded.delete('x-nonce');
  const probe = new Headers();
  const nonce = shell.applyHeaders({ headers: probe });
  forwarded.set('x-nonce', nonce);
  const response = NextResponse.next({ request: { headers: forwarded } });
  probe.forEach((value, name) => response.headers.set(name, value));
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
