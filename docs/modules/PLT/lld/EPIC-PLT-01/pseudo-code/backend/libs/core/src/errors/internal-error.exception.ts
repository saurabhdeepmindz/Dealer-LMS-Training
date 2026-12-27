/**
 * @file    internal-error.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/internal-error.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-011-BE-08
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * InternalErrorException: (500). Nothing sensitive in answers and logs, no failure detail. In plain words: Helps the platform keep this promise: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * InternalErrorException: (500). Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Helps the platform keep this promise: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-08
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-08
 * @contract none
 * @ac       AC-US-PLT01-011-03
 * @dependencies none (framework only)
 */
export class InternalErrorException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-30 true: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
