/**
 * @file    role-permission-reader.port.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.port.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-13
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RolePermissionReaderPort: read. Guarded request: who may do what, and one tenant never sees another. In plain words: Implemented once by the staff and access epic; epics never call it.
 */



/**
 * RolePermissionReaderPort: read. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Implemented once by the staff and access epic; epics never call it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-13
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-13
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @dependencies none (framework only)
 */
export abstract class RolePermissionReaderPort {
  /**
   * The permission names of one user in one tenant. Empty for an unknown user or tenant; never the rights of another tenant.
   * The staff and access epic gives the real reader; until then the in-memory fake is used.
   * A reader that does not implement this method refuses: no default rights are ever given.
   */
  async read(tenantId: string, userId: string): Promise<readonly string[]> {
    void tenantId;
    void userId;
    throw new Error('RolePermissionReaderPort.read is not implemented by this reader');
  }
}
