/**
 * @file    holder.policy.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/policies/holder.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-05
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * HolderPolicy: assertHolder. Guarded request: who may do what, and one tenant never sees another. In plain words: Call assertHolder(item, caller) before acting on an item that waits for a named holder.
 */

import { AccessDeniedException } from '../errors/access-denied.exception.js';
import type { CallerIdentity } from '../services/permission-resolver.service.js';

/** An item that waits for a named holder (an approval, a task, a review). */
export interface HeldItem {
  readonly id: string;
  readonly holderId: string;
  readonly tenantId: string;
  readonly status: string;
}

/** The step the caller wants to take: the table of the entity and the status it goes to. */
export interface HolderStep<Table> {
  readonly table: Table;
  readonly to: string;
}

/** What the policy needs from AuditWriter.recordRefusal. */
export interface HolderRefusalRecorder {
  recordRefusal(event: { what: string; actorId?: string; tenantId?: string; unitId?: string }): Promise<unknown>;
}

/** What the policy needs from StatusTransitionPolicy.assertAllowed. */
export interface HolderTransitions<Table> {
  assertAllowed(table: Table, from: string, to: string): void;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * HolderPolicy: assertHolder. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Call assertHolder(item, caller) before acting on an item that waits for a named holder.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-05
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-05
 * @contract none
 * @ac       AC-US-PLT01-001-04
 * @owasp A01 AC-SEC-PLT-04
 * @dependencies AuditWriter.recordRefusal, StatusTransitionPolicy.assertAllowed
 */
export class HolderPolicy<Table = unknown> {
  constructor(
    private readonly audit: HolderRefusalRecorder,
    private readonly transitions: HolderTransitions<Table>,
  ) {}

  /**
   * Call before acting on an item that waits for a named holder. Only the holder of the same tenant passes, and only when the
   * status allows the step (IllegalTransitionException otherwise). Anyone else, and a missing item, get the same AccessDeniedException
   * and a refusal entry, so the answer never says whether the item exists.
   */
  async assertHolder(item: HeldItem | undefined, caller: CallerIdentity, step: HolderStep<Table>): Promise<void> {
    const holds =
      item !== undefined && text(item.holderId) && text(caller?.userId) && item.holderId === caller.userId && text(item.tenantId) && item.tenantId === caller.tenantId;
    if (!holds) {
      await this.audit.recordRefusal({
        what: `refused: ${caller?.userId ?? 'unknown'} is not the holder of item ${item?.id ?? '(none)'}`,
        ...(text(caller?.userId) ? { actorId: caller.userId } : {}),
        ...(text(caller?.tenantId) ? { tenantId: caller.tenantId } : {}),
        ...(text(caller?.unitId) ? { unitId: caller.unitId } : {}),
      });
      throw new AccessDeniedException();
    }
    this.transitions.assertAllowed(step.table, item.status, step.to);
  }
}
