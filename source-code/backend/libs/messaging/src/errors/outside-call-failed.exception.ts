/**
 * @file    outside-call-failed.exception.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/errors/outside-call-failed.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-016-BE-07
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutsideCallFailedException: (standard error). Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Thrown by the client.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * OutsideCallFailedException: (standard error). Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: Thrown by the client.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-07
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-07
 * @contract none
 * @ac       AC-US-PLT01-016-02
 * @dependencies none (framework only)
 */
export class OutsideCallFailedException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-61 true: Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
