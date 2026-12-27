/**
 * @file    public-routes.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/public-routes.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-03
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PublicRoutes: (constant: list of method and path). Guarded request: who may do what, and one tenant never sees another. In plain words: Add one line per public route of the epic, with the reason.
 */

/** One written public route: the method, the path and the reason it is open. */
export interface PublicRouteEntry {
  readonly method: string;
  readonly path: string;
  readonly reason: string;
}

/**
 * PublicRoutes: (constant: list of method and path). Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Add one line per public route of the epic, with the reason.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-03
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-03
 * @contract none
 * @ac       AC-US-PLT01-001-01
 * @dependencies none (framework only)
 */
/**
 * The written public list. A story that opens a route adds ONE line here with the reason; nothing else opens a route.
 * It is empty on purpose: no story of the foundation names a public route, and an invented line would be an open door.
 */
export const PublicRoutes: readonly PublicRouteEntry[] = Object.freeze([] as PublicRouteEntry[]);
