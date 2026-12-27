/**
 * @file    cors-allow-list.service.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/services/cors-allow-list.service.ts
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-003-BE-01
 * @story   US-PLT01-003
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * CorsAllowList: isAllowed. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Used once in each app's start-up; origins come from config.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * CorsAllowList: isAllowed. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Used once in each app's start-up; origins come from config.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-BE-01
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-BE-01
 * @contract none
 * @ac       AC-US-PLT01-003-03
 * @dependencies none (framework only)
 */
export class CorsAllowList {
  /**
   * CorsAllowList.isAllowed: isAllowed of CorsAllowList.
   * In plain words: isAllowed of CorsAllowList.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-BE-01
   * @contract none
   * @ac       AC-US-PLT01-003-03
   */
  isAllowed(): unknown {
    // TODO: 1 Make AC-SEC-PLT-28 true: Given a request from an origin that is not on the allow-list, when it is made, then it is refused.
  }
}
