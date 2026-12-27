/**
 * @file    permission-change-recorder.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/permission-change-recorder.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-07
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PermissionChangeRecorder: record. Guarded request: who may do what, and one tenant never sees another. In plain words: Call record(change) in the role or permission change service of the epic.
 */

/** The kinds of change that are recorded. */
export type PermissionChangeKind = 'role-granted' | 'role-removed' | 'permission-granted' | 'permission-removed';

const KINDS: readonly string[] = ['role-granted', 'role-removed', 'permission-granted', 'permission-removed'];

/** One role or permission change: who made it, to whom, what. */
export interface PermissionChange {
  readonly actorId: string;
  readonly tenantId: string;
  readonly unitId?: string;
  readonly targetUserId: string;
  readonly change: PermissionChangeKind;
  readonly name: string;
}

/** What the recorder needs from AuditWriter (structural, so this class has no import of the audit library). */
export interface PrivilegeAuditSink {
  record(entry: {
    kind: 'privilege';
    actorId: string;
    tenantId: string;
    unitId?: string;
    what: string;
    result: 'applied';
    occurredAt: string;
  }): Promise<unknown>;
}

const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * PermissionChangeRecorder: record. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Call record(change) in the role or permission change service of the epic.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-07
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-07
 * @contract none
 * @ac       AC-US-PLT01-001-05
 * @dependencies none (framework only)
 */
export class PermissionChangeRecorder {
  constructor(
    private readonly audit: PrivilegeAuditSink,
    private readonly now: () => number = Date.now,
  ) {}

  /** Writes the change to the audit log (who, what, when). A bad change is refused; an audit failure is not hidden. */
  async record(change: PermissionChange): Promise<void> {
    if (!isText(change?.actorId) || !isText(change.tenantId) || !isText(change.targetUserId) || !isText(change.name) || !KINDS.includes(change.change)) {
      throw new Error('Permission change needs an actor, a tenant, a target user, a known kind and a name');
    }
    await this.audit.record({
      kind: 'privilege',
      actorId: change.actorId,
      tenantId: change.tenantId,
      ...(isText(change.unitId) ? { unitId: change.unitId } : {}),
      what: `${change.change} ${change.name} for ${change.targetUserId}`,
      result: 'applied',
      occurredAt: new Date(this.now()).toISOString(),
    });
  }
}
