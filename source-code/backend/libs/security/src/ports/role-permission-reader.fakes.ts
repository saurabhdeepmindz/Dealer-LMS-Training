/**
 * @file    role-permission-reader.fakes.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/ports/role-permission-reader.fakes.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-14
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * InMemoryRolePermissionReader: read, seed. Guarded request: who may do what, and one tenant never sees another. In plain words: Stand-in for tests of every epic until the staff and access tables exist.
 */

import { RolePermissionReaderPort } from './role-permission-reader.port.js';

const keyOf = (tenantId: string, userId: string): string => JSON.stringify([tenantId, userId]);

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
export class InMemoryRolePermissionReader extends RolePermissionReaderPort {
  private readonly rights = new Map<string, readonly string[]>();

  /** For tests: sets (replaces) the rights of a user in a tenant. */
  seed(tenantId: string, userId: string, permissions: readonly string[]): void {
    this.rights.set(keyOf(tenantId, userId), [...permissions]);
  }

  override async read(tenantId: string, userId: string): Promise<readonly string[]> {
    return [...(this.rights.get(keyOf(tenantId, userId)) ?? [])];
  }
}
