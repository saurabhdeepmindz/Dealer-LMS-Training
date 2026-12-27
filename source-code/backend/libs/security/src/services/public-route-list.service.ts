/**
 * @file    public-route-list.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/public-route-list.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-02
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PublicRouteList: isPublic. Guarded request: who may do what, and one tenant never sees another. In plain words: Helps the platform keep this promise: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry ...
 */

/** One route written on the public list. */
export interface PublicRoute {
  readonly method: string;
  readonly path: string;
}

const METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);
const PARAM = ':';
const UNSAFE_PATH = /(^|\/)\.\.?(\/|$)|\/\/|%2f|%5c|\\/i;

const segmentsOf = (path: string): string[] => path.split('/').filter((s) => s !== '');

/** The path as the router sees it: no query string, no fragment, no trailing slash. */
const cleanPath = (raw: unknown): string | null => {
  if (typeof raw !== 'string' || raw === '' || !raw.startsWith('/')) return null;
  const bare = raw.split(/[?#]/)[0] ?? '';
  if (UNSAFE_PATH.test(bare)) return null;
  return bare.length > 1 ? bare.replace(/\/+$/, '') : bare;
};

/**
 * PublicRouteList: isPublic. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Helps the platform keep this promise: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry ...
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-02
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-02
 * @contract none
 * @ac       AC-US-PLT01-001-01
 * @dependencies none (framework only)
 */
export class PublicRouteList {
  private readonly routes: readonly { method: string; parts: string[] }[];

  constructor(routes: readonly PublicRoute[]) {
    this.routes = routes.map((r) => {
      const method = String(r.method).toUpperCase();
      if (!METHODS.has(method)) throw new Error(`Public route list: method ${String(r.method)} is not allowed`);
      const path = cleanPath(r.path);
      if (path === null || path.includes('*')) throw new Error(`Public route list: path ${String(r.path)} is not allowed`);
      return { method, parts: segmentsOf(path) };
    });
  }

  /** True only when the method and path are written on the list; any other route is closed. */
  isPublic(method: string, path: string): boolean {
    const clean = cleanPath(path);
    if (clean === null || typeof method !== 'string') return false;
    const wanted = segmentsOf(clean);
    const verb = method.toUpperCase();
    return this.routes.some((r) => r.method === verb && this.sameShape(r.parts, wanted));
  }

  private sameShape(listed: string[], wanted: string[]): boolean {
    if (listed.length !== wanted.length) return false;
    return listed.every((part, i) => (part.startsWith(PARAM) ? wanted[i] !== '' : part === wanted[i]));
  }
}
