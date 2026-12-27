/**
 * @file    session-expired.exception.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/errors/session-expired.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-010-BE-10
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SessionExpiredException: (401). Sessions: token, expiry, rotation, one way to end. In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * SessionExpiredException: (401). Sessions: token, expiry, rotation, one way to end.
 * In plain words: Helps the platform keep this promise: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-10
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-10
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @dependencies none (framework only)
 */
export class SessionExpiredException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-41 true: Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
