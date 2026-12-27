/**
 * @file    status-transition.policy.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/policies/status-transition.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-01
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * StatusTransitionPolicy: assertAllowed. Status steps, repeated actions and threat notes. In plain words: Give the table of allowed steps of the entity; call assertAllowed(table, from, to) in the service.
 */

import { IllegalTransitionException } from '../errors/illegal-transition.exception.js';
import type { TransitionTable } from '../interfaces/transition-table.interface.js';

/**
 * StatusTransitionPolicy: assertAllowed. Status steps, repeated actions and threat notes.
 * In plain words: Give the table of allowed steps of the entity; call assertAllowed(table, from, to) in the service.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-01
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-01
 * @contract none
 * @ac       AC-US-PLT01-005-01
 * @owasp A04 AC-SEC-PLT-20
 * @dependencies none (framework only)
 */
export class StatusTransitionPolicy {
  /** True when the table lists the step from -> to (own entries only; a name from the object prototype never matches). */
  isAllowed(table: TransitionTable, from: string, to: string): boolean {
    if (typeof from !== 'string' || typeof to !== 'string') return false;
    if (!Object.hasOwn(table.allowed, from)) return false;
    return table.allowed[from].includes(to);
  }

  /** Throws IllegalTransitionException (409) when the step is not allowed. It changes nothing: the caller keeps the old status. */
  assertAllowed(table: TransitionTable, from: string, to: string): void {
    if (!this.isAllowed(table, from, to)) throw new IllegalTransitionException({ table: table.name, from: String(from), to: String(to) });
  }
}
