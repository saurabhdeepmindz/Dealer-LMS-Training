/**
 * @file    bad-signature.exception.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/bad-signature.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-017-BE-04
 * @story   US-PLT01-017
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BadSignatureException: (401). Signed calls from outside systems. In plain words: Thrown by the guard.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * BadSignatureException: (401). Signed calls from outside systems.
 * In plain words: Thrown by the guard.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-017 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-017-BE-04
 * @story    US-PLT01-017
 * @subtask  ST-PLT01-017-BE-04
 * @contract none
 * @ac       AC-US-PLT01-017-01
 * @dependencies none (framework only)
 */
export class BadSignatureException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-54 true: Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
