/**
 * @file    action-failed.exception.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/errors/action-failed.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-006-BE-07
 * @story   US-PLT01-006
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ActionFailedException: (standard error). All-or-nothing actions and effects after commit. In plain words: Thrown by run(fn) after rollback.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * ActionFailedException: (standard error). All-or-nothing actions and effects after commit.
 * In plain words: Thrown by run(fn) after rollback.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-006 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-006-BE-07
 * @story    US-PLT01-006
 * @subtask  ST-PLT01-006-BE-07
 * @contract none
 * @ac       AC-US-PLT01-006-01
 * @dependencies none (framework only)
 */
export class ActionFailedException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-25 true: Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
