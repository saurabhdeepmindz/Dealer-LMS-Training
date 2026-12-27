/**
 * @file    rbac-matrix.ts
 * @module  Tests
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/rbac/rbac-matrix.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-17
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RbacMatrix: forEachRestrictedAction. Guarded request: who may do what, and one tenant never sees another. In plain words: List each restricted action of the epic once; the matrix calls it directly as every other role.
 */

/** A restricted action: its name and the permission it needs. */
export interface RbacAction {
  readonly name: string;
  readonly permission: string;
}

/** A role and the permissions it holds. */
export interface RbacRole {
  readonly name: string;
  readonly permissions: readonly string[];
}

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
   * Calls `check(action, role, expected)` for every action with every role: `refuse` when the role lacks the permission,
   * `allow` when it holds it. Returns the number of pairs visited. A failing pair is named in the error.
   */
  async forEachRestrictedAction(
    actions: readonly RbacAction[],
    roles: readonly RbacRole[],
    check: (action: RbacAction, role: RbacRole, expected: 'allow' | 'refuse') => Promise<void>,
  ): Promise<number> {
    if (actions.length === 0 || roles.length === 0) throw new Error('RbacMatrix: no action or no role to try');
    let visited = 0;
    for (const action of actions) {
      for (const role of roles) {
        const expected = role.permissions.includes(action.permission) ? 'allow' : 'refuse';
        try {
          await check(action, role, expected);
        } catch (e) {
          throw new Error(`RbacMatrix: "${action.name}" as "${role.name}" (${expected}): ${(e as Error).message}`, { cause: e });
        }
        visited += 1;
      }
    }
    return visited;
  }
}
