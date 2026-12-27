/**
 * @file    eslint.config.mjs
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/eslint.config.mjs
 * @lld-synced   v0.1
 * @status       pseudo
 * @subtask ST-PLT01-003-FE-02
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * NoRawHtmlRule: configure. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: Helps the platform keep this promise: Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run.
 */

// Pseudo-code: bodies are TODO steps; /prd elaborates them. Imports are added when the class is elaborated.

/**
 * NoRawHtmlRule: configure. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: Helps the platform keep this promise: Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-02
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-02
 * @contract none
 * @ac       AC-US-PLT01-003-01
 * @dependencies none (framework only)
 */
export class NoRawHtmlRule {
  /**
   * NoRawHtmlRule.configure: configure of NoRawHtmlRule.
   * In plain words: configure of NoRawHtmlRule.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-02
   * @contract none
   * @ac       AC-US-PLT01-003-01
   */
  configure() {
    // TODO: 1 Make AC-SEC-PLT-15 true: Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run.
  }
}
