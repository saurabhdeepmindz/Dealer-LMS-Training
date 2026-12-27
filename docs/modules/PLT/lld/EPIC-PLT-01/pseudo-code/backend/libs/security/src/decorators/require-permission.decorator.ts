/**
 * @file    require-permission.decorator.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/decorators/require-permission.decorator.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-001-BE-06
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RequirePermission: forRoute. Guarded request: who may do what, and one tenant never sees another. In plain words: Put it on every controller method that is not public.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * RequirePermission: forRoute. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Put it on every controller method that is not public.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-06
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-06
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @dependencies none (framework only)
 */
export class RequirePermission {
  /**
   * RequirePermission.forRoute: forRoute of RequirePermission.
   * In plain words: forRoute of RequirePermission.
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-06
   * @contract none
   * @ac       AC-US-PLT01-001-03
   */
  forRoute(): unknown {
    // TODO: 1 Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.
  }
}
