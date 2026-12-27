/**
 * @file    permission-resolver.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-resolver.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-04
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PermissionResolver: resolve, has. Guarded request: who may do what, and one tenant never sees another. In plain words: Call has(caller, permission) in a service when a rule depends on the right (not only on the route).
 */

/** Who is asking: taken from the verified token, never from the request body. */
export interface CallerIdentity {
  readonly userId: string;
  readonly tenantId: string;
  readonly unitId: string;
}

/** What the resolver needs from the role and permission reader (kept structural; see RolePermissionReaderPort). */
export interface PermissionReader {
  read(tenantId: string, userId: string): Promise<readonly string[]>;
}

const isText = (v: unknown): v is string => typeof v === 'string' && v !== '';

/**
 * PermissionResolver: resolve, has. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Call has(caller, permission) in a service when a rule depends on the right (not only on the route).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-04
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-04
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @ac       AC-US-PLT01-001-05
 * @owasp A01 AC-SEC-PLT-05
 * @dependencies none (framework only)
 */
export class PermissionResolver {
  constructor(private readonly reader: PermissionReader) {}

  /**
   * Reads the rights of the caller NOW (every request; nothing is kept between requests, so a change applies on the next one).
   * A missing tenant or user gives an empty set: nothing is allowed. A reader failure is not hidden.
   */
  async resolve(caller: CallerIdentity): Promise<ReadonlySet<string>> {
    if (!isText(caller?.tenantId) || !isText(caller?.userId)) return new Set<string>();
    const rights = await this.reader.read(caller.tenantId, caller.userId);
    return new Set(rights.filter(isText));
  }

  /** True only when the exact permission is in the set (the same check the screen uses, so a hidden button does not protect). */
  has(permissions: ReadonlySet<string>, permission: string): boolean {
    return permissions instanceof Set && isText(permission) && permissions.has(permission);
  }
}
