/**
 * @file    illegal-transition.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/illegal-transition.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-005-BE-06
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * IllegalTransitionException: (409). Status steps, repeated actions and threat notes. In plain words: Thrown by the policy.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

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
  // TODO: 1 Make AC-SEC-PLT-20 true: Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
