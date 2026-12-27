/**
 * @file    role-permission-reader.fakes.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.fakes.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-001-BE-14
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * InMemoryRolePermissionReader: read, seed. Guarded request: who may do what, and one tenant never sees another. In plain words: Stand-in for tests of every epic until the staff and access tables exist.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * InMemoryRolePermissionReader: read, seed. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Stand-in for tests of every epic until the staff and access tables exist.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-14
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-14
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @dependencies none (framework only)
 */
export class InMemoryRolePermissionReader {
  /**
   * InMemoryRolePermissionReader.read: read of InMemoryRolePermissionReader.
   * In plain words: read of InMemoryRolePermissionReader.
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-14
   * @contract none
   * @ac       AC-US-PLT01-001-03
   */
  read(): unknown {
    // TODO: 1 Make AC-SEC-PLT-03 true: Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused.
  }

  /**
   * InMemoryRolePermissionReader.seed: seed of InMemoryRolePermissionReader.
   * In plain words: seed of InMemoryRolePermissionReader.
   *
   * @story    US-PLT01-001
   * @subtask  ST-PLT01-001-BE-14
   * @contract none
   * @ac       AC-US-PLT01-001-03
   */
  seed(): unknown {
    // TODO: 1 Helper of InMemoryRolePermissionReader.read: do the part of the work its name says, as the steps of those methods need it (LLD slice 1).
  }
}
