/**
 * @file    public-routes.ts
 * @module  Config
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/config/public-routes.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-001-BE-03
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PublicRoutes: (constant: list of method and path). Guarded request: who may do what, and one tenant never sees another. In plain words: Add one line per public route of the epic, with the reason.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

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
export const PublicRoutes = [
  // TODO: fill from the LLD (constant: list of method and path)
  // TODO: 1 Make AC-SEC-PLT-01 true: Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list.
];
