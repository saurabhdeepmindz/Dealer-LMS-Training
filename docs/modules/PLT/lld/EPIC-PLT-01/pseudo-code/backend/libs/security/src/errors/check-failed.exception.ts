/**
 * @file    check-failed.exception.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/errors/check-failed.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-007-BE-08
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CheckFailedException: (refusal). Limits and fail-closed checks. In plain words: Thrown by FailClosedRunner.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * CheckFailedException: (refusal). Limits and fail-closed checks.
 * In plain words: Thrown by FailClosedRunner.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-08
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-08
 * @contract none
 * @ac       AC-US-PLT01-007-02
 * @dependencies none (framework only)
 */
export class CheckFailedException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-24 true: Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
