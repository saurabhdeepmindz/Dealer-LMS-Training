/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/ports/assistant-settings.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS04-001-BE-08
 * @story US-CUS04-001
 * @contract none
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS04-001-BE-08 | US-CUS04-001 | none | criteria none of its own (platform controls apply)
 * @class AssistantSettingsPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use InMemoryAssistantSettings.
 * @dependencies InMemoryAssistantSettings (ST-CUS04-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface AssistantSettingsPort {

  /**
   * @story US-CUS04-001  @contract none  @subtask ST-CUS04-001-BE-08
   * In plain words: contract of read: input, answer and refusals as in the register of LLD section 3 (Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use InMemoryAssistantSettings.).
   * @dependencies InMemoryAssistantSettings (ST-CUS04-001-BE-09)
   */
  // TODO: Contract of read: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over TenantSettingsReader.assistant of EPIC-TEN-01; tests use
  //       InMemoryAssistantSettings.).
  read(): unknown;
}
