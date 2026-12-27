/**
 * @file    validation-failed.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/validation-failed.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-002-BE-07
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ValidationFailedException: fields). Input: only well-formed data, hostile text stays text. In plain words: Thrown by the pipe; an epic throws it for a rule broken between fields.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * ValidationFailedException: fields). Input: only well-formed data, hostile text stays text.
 * In plain words: Thrown by the pipe; an epic throws it for a rule broken between fields.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-07
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-07
 * @contract none
 * @ac       AC-US-PLT01-002-01
 * @dependencies none (framework only)
 */
export class ValidationFailedException extends BaseException {
  /**
   * ValidationFailedException.fields): fields) of ValidationFailedException.
   * In plain words: fields) of ValidationFailedException.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-07
   * @contract none
   * @ac       AC-US-PLT01-002-01
   */
  fields)(): unknown {
    // TODO: 1 Make AC-SEC-PLT-13 true: Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved.
    // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  }
}
