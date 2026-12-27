/**
 * @file    illegal-transition.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/illegal-transition.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-BE-06
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * IllegalTransitionException: (409). Status steps, repeated actions and threat notes. In plain words: Thrown by the policy.
 */

import { BaseException } from '@libs/common';

/** What the log keeps about a refused change (never in the body). */
export interface TransitionDetail {
  readonly table: string;
  readonly from: string;
  readonly to: string;
}

/**
 * IllegalTransitionException: (409). Status steps, repeated actions and threat notes.
 * In plain words: Thrown by the policy.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-BE-06
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-BE-06
 * @contract none
 * @ac       AC-US-PLT01-005-01
 * @dependencies none (framework only)
 */
export class IllegalTransitionException extends BaseException {
  static readonly CODE = 'ILLEGAL_TRANSITION';
  static readonly MESSAGE = 'That change is not allowed at this step.';

  constructor(readonly detail?: TransitionDetail) {
    super(IllegalTransitionException.CODE, IllegalTransitionException.MESSAGE, 409, [], detail);
  }
}
