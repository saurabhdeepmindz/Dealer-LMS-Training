/**
 * @file    sensitive-fields.constant.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/constants/sensitive-fields.constant.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-011-BE-01
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SensitiveFieldList: (constant). Nothing sensitive in answers and logs, no failure detail. In plain words: Add a field name when an epic introduces a sensitive field.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * SensitiveFieldList: (constant). Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Add a field name when an epic introduces a sensitive field.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-01
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-01
 * @contract none
 * @ac       AC-US-PLT01-011-01
 * @dependencies none (framework only)
 */
export const SensitiveFieldList = [
  // TODO: fill from the LLD (constant)
  // TODO: 1 Make AC-SEC-PLT-10 true: Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out.
];
