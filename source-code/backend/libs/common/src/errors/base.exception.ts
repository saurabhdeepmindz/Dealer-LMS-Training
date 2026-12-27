/**
 * @file    base.exception.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/base.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-011-BE-07
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BaseException: toBody. Nothing sensitive in answers and logs, no failure detail. In plain words: Every exception of every lib extends it.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * BaseException: toBody. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Every exception of every lib extends it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-07
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-07
 * @contract none
 * @ac       AC-US-PLT01-011-03
 * @dependencies none (framework only)
 */
export class BaseException extends BaseException {
  /**
   * BaseException.toBody: toBody of BaseException.
   * In plain words: toBody of BaseException.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-07
   * @contract none
   * @ac       AC-US-PLT01-011-03
   */
  toBody(): unknown {
    // TODO: 1 Make AC-SEC-PLT-30 true: Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names.
    // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  }
}
