/**
 * @file    public-routes.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/public-routes.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-03, ST-CUS01-001-BE-14
 * @story   US-PLT01-001, US-CUS01-001
 * @contract API-AUTH-01, API-AUTH-02, API-AUTH-03, API-AUTH-08, API-AUTH-09
 * @author  Platform team
 * @version 0.1.1
 * @since   2026-12-27
 *
 * PublicRoutes: (constant: list of method and path). Guarded request: who may do what, and one tenant never sees another. In plain words: Add one line per public route of the epic, with the reason.
 */

/** Where a public route takes its tenant from, since there is no session yet (open point P-7). */
export type TenantSource = 'dealerToken' | 'registration';

/** One written public route: the method, the path, the reason it is open and, for a customer route, where its tenant comes from. */
export interface PublicRouteEntry {
  readonly method: string;
  readonly path: string;
  readonly reason: string;
  readonly tenantFrom?: TenantSource;
}

const AUTH = '/api/customer/v1/auth';

/**
 * PublicRoutes: (constant: list of method and path). Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Add one line per public route of the epic, with the reason.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-001-BE-14
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-14
 * @contract API-AUTH-01
 * @ac       AC-US-CUS01-001-04
 * @dependencies PublicRouteList.isPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-02)
 */
/**
 * The written public list. A story that opens a route adds ONE line here with the reason; nothing else opens a route.
 * The lines of EPIC-CUS-01 are the welcome entry, the consent notice, the registration, the code request and the code check:
 * a person who is not signed in must reach them. Every other customer route stays closed without a valid token
 * (PublicRouteList.isPublic reads this list only).
 */
export const PublicRoutes: readonly PublicRouteEntry[] = Object.freeze([
  { method: 'GET', path: `${AUTH}/entry`, reason: 'API-AUTH-09: the welcome entry opened from a dealer QR code, before any sign-in', tenantFrom: 'dealerToken' },
  { method: 'GET', path: `${AUTH}/consent-notice`, reason: 'API-AUTH-08: the consent notice is read before registering, before any sign-in', tenantFrom: 'dealerToken' },
  { method: 'POST', path: `${AUTH}/register`, reason: 'API-AUTH-01: registration of a new customer, before any sign-in', tenantFrom: 'dealerToken' },
  { method: 'POST', path: `${AUTH}/code/request`, reason: 'API-AUTH-02: the one-time code is asked for before the session exists', tenantFrom: 'registration' },
  { method: 'POST', path: `${AUTH}/code/verify`, reason: 'API-AUTH-03: the one-time code is checked to start the session', tenantFrom: 'registration' },
  // @fix DEF-PLT-010: the refresh cookie is the proof; it is asked for when the access token has expired
  { method: 'POST', path: `${AUTH}/token/refresh`, reason: 'API-AUTH-04: the refresh cookie alone renews a session whose access token has expired' },
] as PublicRouteEntry[]);
