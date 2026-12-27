/**
 * @file    file-refused.exception.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/errors/file-refused.exception.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-004-BE-09
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * FileRefusedException: (422 or 409). Files: checked by content, kept safe, changes detected. In plain words: Thrown by FileChecker and FileStore.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * FileRefusedException: (422 or 409). Files: checked by content, kept safe, changes detected.
 * In plain words: Thrown by FileChecker and FileStore.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-09
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-09
 * @contract none
 * @ac       AC-US-PLT01-004-01
 * @dependencies none (framework only)
 */
export class FileRefusedException extends BaseException {
  // TODO: 1 Make AC-SEC-PLT-16 true: Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check.
  // TODO: 2 Build the standard error body (code, message, requestId, fields) without internal detail; the status code is the one named in the LLD.
  // Members are decided when the class is elaborated (see the LLD).
}
