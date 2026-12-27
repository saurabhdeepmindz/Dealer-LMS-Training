/**
 * @file    rbac-matrix.ts
 * @module  Tests
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/rbac/rbac-matrix.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-001-BE-17
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RbacMatrix: forEachRestrictedAction. Guarded request: who may do what, and one tenant never sees another. In plain words: List each restricted action of the epic once; the matrix calls it directly as every other role.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * RbacMatrix: forEachRestrictedAction. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: List each restricted action of the epic once; the matrix calls it directly as every other role.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-17
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-17
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @dependencies none (framework only)
 */
export class RbacMatrix {
  /**
   * RbacMatrix.forEachRestrictedAction: forEachRestrictedAction of RbacMatrix.
   * In plain words: forEachRestrictedAction of RbacMatrix.
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-17
   * @contract none
   * @ac       AC-US-PLT01-001-03
   */
  forEachRestrictedAction(): unknown {
    // TODO: 1 Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.
  }
}
